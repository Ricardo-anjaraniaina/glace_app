-- Gestion de stock pour le panneau admin.
--
-- Principe :
--   * products.stock_quantity = NULL  -> stock non suivi (comportement actuel,
--     aucun produit existant n'est bloqué par cette migration).
--   * products.stock_quantity = N     -> stock suivi : place_order refuse la
--     commande si N est insuffisant, décrémente N, et le produit passe en
--     "Rupture" (is_available = FALSE) quand N atteint 0.
--   * Toute variation est journalisée dans stock_movements.
--   * Une commande annulée remet les quantités en stock (sauf si elle était
--     déjà terminée).

-- ---------------------------------------------------------------------------
-- 1. Colonnes de stock
-- ---------------------------------------------------------------------------
ALTER TABLE public.products
  ADD COLUMN stock_quantity INTEGER
    CHECK (stock_quantity IS NULL OR stock_quantity >= 0),
  ADD COLUMN low_stock_threshold INTEGER NOT NULL DEFAULT 5
    CHECK (low_stock_threshold >= 0);

-- ---------------------------------------------------------------------------
-- 2. Journal des mouvements de stock (lecture admin uniquement)
-- ---------------------------------------------------------------------------
CREATE TABLE public.stock_movements (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  product_id UUID NOT NULL
    REFERENCES public.products(id)
    ON DELETE CASCADE,
  delta INTEGER NOT NULL,
  quantity_after INTEGER NOT NULL CHECK (quantity_after >= 0),
  reason TEXT NOT NULL
    CHECK (reason IN ('restock', 'adjustment', 'order', 'order_cancelled')),
  order_id UUID
    REFERENCES public.orders(id)
    ON DELETE SET NULL,
  created_by UUID
    REFERENCES public.profiles(id)
    ON DELETE SET NULL,
  note TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_stock_movements_product_id
  ON public.stock_movements(product_id, created_at DESC);
CREATE INDEX idx_stock_movements_order_id
  ON public.stock_movements(order_id);

ALTER TABLE public.stock_movements ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Admins can view stock movements"
ON public.stock_movements FOR SELECT TO authenticated
USING (public.is_admin());

GRANT SELECT ON public.stock_movements TO authenticated;

-- ---------------------------------------------------------------------------
-- 3. Fonction interne : applique une variation de stock + journal
--    (jamais appelable depuis l'API : réservée aux autres fonctions)
-- ---------------------------------------------------------------------------
CREATE OR REPLACE FUNCTION public.apply_stock_change(
  p_product UUID,
  p_delta INTEGER,
  p_reason TEXT,
  p_order UUID,
  p_user UUID,
  p_note TEXT
)
RETURNS VOID
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = ''
AS $$
DECLARE
  v_new INTEGER;
BEGIN
  UPDATE public.products
  SET stock_quantity = stock_quantity + p_delta,
      -- Réapprovisionné depuis 0 -> de nouveau disponible ; à 0 -> rupture.
      is_available = CASE
        WHEN stock_quantity + p_delta > 0 THEN (is_available OR stock_quantity = 0)
        ELSE FALSE
      END
  WHERE id = p_product
    AND stock_quantity IS NOT NULL
  RETURNING stock_quantity INTO v_new;

  -- Produit sans suivi de stock : rien à faire.
  IF v_new IS NULL THEN
    RETURN;
  END IF;

  INSERT INTO public.stock_movements
    (product_id, delta, quantity_after, reason, order_id, created_by, note)
  VALUES
    (p_product, p_delta, v_new, p_reason, p_order, p_user, NULLIF(TRIM(p_note), ''));
END;
$$;

REVOKE EXECUTE ON FUNCTION public.apply_stock_change(UUID, INTEGER, TEXT, UUID, UUID, TEXT)
FROM PUBLIC, anon, authenticated;

-- ---------------------------------------------------------------------------
-- 4. Fonctions admin : ajuster (+/-) ou définir le stock
-- ---------------------------------------------------------------------------
CREATE OR REPLACE FUNCTION public.admin_adjust_stock(
  p_product_id UUID,
  p_delta INTEGER,
  p_reason TEXT,
  p_note TEXT
)
RETURNS INTEGER
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = ''
AS $$
DECLARE
  v_current INTEGER;
  v_new INTEGER;
BEGIN
  IF NOT public.is_admin() THEN
    RAISE EXCEPTION 'Accès réservé aux administrateurs.';
  END IF;

  IF p_reason NOT IN ('restock', 'adjustment') THEN
    RAISE EXCEPTION 'Motif invalide.';
  END IF;

  IF p_delta IS NULL OR p_delta = 0 THEN
    RAISE EXCEPTION 'La variation doit être différente de zéro.';
  END IF;

  SELECT stock_quantity INTO v_current
  FROM public.products WHERE id = p_product_id FOR UPDATE;

  IF NOT FOUND THEN
    RAISE EXCEPTION 'Produit introuvable.';
  END IF;

  IF v_current IS NULL THEN
    RAISE EXCEPTION 'Le stock de ce produit n''est pas suivi. Définissez d''abord une quantité.';
  END IF;

  IF v_current + p_delta < 0 THEN
    RAISE EXCEPTION 'Stock insuffisant : % en stock, retrait de % impossible.', v_current, -p_delta;
  END IF;

  PERFORM public.apply_stock_change(
    p_product_id, p_delta, p_reason, NULL, (SELECT auth.uid()), p_note
  );

  SELECT stock_quantity INTO v_new FROM public.products WHERE id = p_product_id;
  RETURN v_new;
END;
$$;

-- p_quantity NULL = arrêter le suivi du stock de ce produit.
CREATE OR REPLACE FUNCTION public.admin_set_stock(
  p_product_id UUID,
  p_quantity INTEGER,
  p_note TEXT
)
RETURNS VOID
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = ''
AS $$
DECLARE
  v_current INTEGER;
  v_exists BOOLEAN;
BEGIN
  IF NOT public.is_admin() THEN
    RAISE EXCEPTION 'Accès réservé aux administrateurs.';
  END IF;

  IF p_quantity IS NOT NULL AND p_quantity < 0 THEN
    RAISE EXCEPTION 'La quantité ne peut pas être négative.';
  END IF;

  SELECT stock_quantity, TRUE INTO v_current, v_exists
  FROM public.products WHERE id = p_product_id FOR UPDATE;

  IF v_exists IS NOT TRUE THEN
    RAISE EXCEPTION 'Produit introuvable.';
  END IF;

  -- Arrêt du suivi : le produit redevient "illimité". S'il n'était
  -- indisponible que parce qu'il était à 0, il redevient commandable.
  IF p_quantity IS NULL THEN
    UPDATE public.products
    SET stock_quantity = NULL,
        is_available = is_available OR COALESCE(v_current = 0, FALSE)
    WHERE id = p_product_id;
    RETURN;
  END IF;

  -- Démarrage du suivi : on pose la quantité (0 par défaut) puis on applique
  -- l'écart, pour que la disponibilité et le journal restent cohérents.
  IF v_current IS NULL THEN
    UPDATE public.products SET stock_quantity = 0 WHERE id = p_product_id;
    v_current := 0;
  END IF;

  IF p_quantity = v_current THEN
    RETURN;
  END IF;

  PERFORM public.apply_stock_change(
    p_product_id, p_quantity - v_current, 'adjustment', NULL, (SELECT auth.uid()), p_note
  );
END;
$$;

REVOKE EXECUTE ON FUNCTION public.admin_adjust_stock(UUID, INTEGER, TEXT, TEXT)
FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.admin_adjust_stock(UUID, INTEGER, TEXT, TEXT)
TO authenticated;

REVOKE EXECUTE ON FUNCTION public.admin_set_stock(UUID, INTEGER, TEXT)
FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.admin_set_stock(UUID, INTEGER, TEXT)
TO authenticated;

-- ---------------------------------------------------------------------------
-- 5. place_order : vérifie et décrémente le stock
-- ---------------------------------------------------------------------------
CREATE OR REPLACE FUNCTION public.place_order(
  p_delivery_method TEXT,
  p_recipient_name TEXT,
  p_recipient_phone TEXT,
  p_address_line TEXT,
  p_city TEXT,
  p_notes TEXT,
  p_payment_provider TEXT
)
RETURNS TEXT
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = ''
AS $$
DECLARE
  v_user UUID := (SELECT auth.uid());
  v_cart UUID;
  v_subtotal INTEGER;
  v_fee INTEGER := 0;
  v_order_id UUID;
  v_order_number TEXT;
  v_short TEXT;
BEGIN
  IF v_user IS NULL THEN
    RAISE EXCEPTION 'Connexion requise.';
  END IF;

  IF p_delivery_method NOT IN ('pickup', 'delivery') THEN
    RAISE EXCEPTION 'Mode de livraison invalide.';
  END IF;

  IF COALESCE(TRIM(p_recipient_name), '') = '' OR COALESCE(TRIM(p_recipient_phone), '') = '' THEN
    RAISE EXCEPTION 'Le nom et le numéro de téléphone sont obligatoires.';
  END IF;

  IF p_delivery_method = 'delivery' AND COALESCE(TRIM(p_address_line), '') = '' THEN
    RAISE EXCEPTION 'Veuillez renseigner une adresse de livraison.';
  END IF;

  IF p_payment_provider NOT IN ('mvola', 'orange_money', 'airtel_money', 'cash', 'card') THEN
    RAISE EXCEPTION 'Moyen de paiement invalide.';
  END IF;

  SELECT id INTO v_cart FROM public.carts WHERE user_id = v_user FOR UPDATE;
  IF v_cart IS NULL OR NOT EXISTS (
    SELECT 1 FROM public.cart_items WHERE cart_id = v_cart
  ) THEN
    RAISE EXCEPTION 'Votre panier est vide.';
  END IF;

  -- Verrouille les produits du panier (ordre stable : pas d'interblocage)
  -- pour que deux commandes simultanées ne dépassent pas le stock.
  PERFORM 1
  FROM public.products p
  WHERE p.id IN (SELECT product_id FROM public.cart_items WHERE cart_id = v_cart)
  ORDER BY p.id
  FOR UPDATE;

  IF EXISTS (
    SELECT 1
    FROM public.cart_items ci
    JOIN public.products p ON p.id = ci.product_id
    LEFT JOIN public.categories c ON c.id = p.category_id
    WHERE ci.cart_id = v_cart
      AND NOT (p.is_active AND p.is_available AND COALESCE(c.is_active, FALSE))
  ) THEN
    RAISE EXCEPTION 'Certains articles de votre panier ne sont plus disponibles. Retirez-les pour continuer.';
  END IF;

  SELECT p.name INTO v_short
  FROM public.cart_items ci
  JOIN public.products p ON p.id = ci.product_id
  WHERE ci.cart_id = v_cart
    AND p.stock_quantity IS NOT NULL
    AND p.stock_quantity < ci.quantity
  LIMIT 1;

  IF v_short IS NOT NULL THEN
    RAISE EXCEPTION 'Stock insuffisant pour « % ». Réduisez la quantité pour continuer.', v_short;
  END IF;

  SELECT SUM(p.price * ci.quantity) INTO v_subtotal
  FROM public.cart_items ci
  JOIN public.products p ON p.id = ci.product_id
  WHERE ci.cart_id = v_cart;

  INSERT INTO public.orders (user_id, subtotal_amount, delivery_fee, total_amount, notes)
  VALUES (v_user, v_subtotal, v_fee, v_subtotal + v_fee, NULLIF(TRIM(p_notes), ''))
  RETURNING id, order_number INTO v_order_id, v_order_number;

  INSERT INTO public.order_items (order_id, product_id, product_name, unit_price, quantity)
  SELECT v_order_id, p.id, p.name, p.price, ci.quantity
  FROM public.cart_items ci
  JOIN public.products p ON p.id = ci.product_id
  WHERE ci.cart_id = v_cart;

  PERFORM public.apply_stock_change(
    ci.product_id, -ci.quantity, 'order', v_order_id, v_user, NULL
  )
  FROM public.cart_items ci
  WHERE ci.cart_id = v_cart;

  INSERT INTO public.deliveries (
    order_id, delivery_method, recipient_name, recipient_phone,
    address_line, city, delivery_notes
  )
  VALUES (
    v_order_id, p_delivery_method, TRIM(p_recipient_name), TRIM(p_recipient_phone),
    CASE WHEN p_delivery_method = 'delivery' THEN TRIM(p_address_line) END,
    CASE WHEN p_delivery_method = 'delivery' THEN NULLIF(TRIM(p_city), '') END,
    NULLIF(TRIM(p_notes), '')
  );

  INSERT INTO public.payments (order_id, user_id, provider, amount)
  VALUES (v_order_id, v_user, p_payment_provider, v_subtotal + v_fee);

  DELETE FROM public.cart_items WHERE cart_id = v_cart;

  RETURN v_order_number;
END;
$$;

-- ---------------------------------------------------------------------------
-- 6. Statut de commande : remise en stock à l'annulation, pas de réactivation
--    (couvre l'annulation client via cancel_order ET l'annulation admin)
-- ---------------------------------------------------------------------------
CREATE OR REPLACE FUNCTION public.handle_order_status_change()
RETURNS TRIGGER
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = ''
AS $$
BEGIN
  IF OLD.status IN ('cancelled', 'completed') AND NEW.status <> OLD.status THEN
    RAISE EXCEPTION 'Une commande % ne peut plus changer de statut.',
      CASE OLD.status WHEN 'cancelled' THEN 'annulée' ELSE 'terminée' END;
  END IF;

  IF NEW.status = 'cancelled' THEN
    PERFORM public.apply_stock_change(
      oi.product_id, oi.quantity, 'order_cancelled', NEW.id, (SELECT auth.uid()), NULL
    )
    FROM public.order_items oi
    WHERE oi.order_id = NEW.id;
  END IF;

  RETURN NEW;
END;
$$;

REVOKE EXECUTE ON FUNCTION public.handle_order_status_change()
FROM PUBLIC, anon, authenticated;

CREATE TRIGGER on_order_status_change
BEFORE UPDATE OF status ON public.orders
FOR EACH ROW
WHEN (OLD.status IS DISTINCT FROM NEW.status)
EXECUTE FUNCTION public.handle_order_status_change();
