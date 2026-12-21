-- Sécurisation du tunnel de vente : la commande est créée de façon atomique
-- côté base, avec les prix réels. Les clients ne peuvent plus insérer
-- directement dans orders / order_items / deliveries / payments.

-- 1. Cohérence des montants et quantités
ALTER TABLE public.orders
  ADD CONSTRAINT orders_total_consistent
  CHECK (total_amount = subtotal_amount + delivery_fee);

ALTER TABLE public.cart_items
  ADD CONSTRAINT cart_items_quantity_max CHECK (quantity <= 99);

ALTER TABLE public.order_items
  ADD CONSTRAINT order_items_quantity_max CHECK (quantity <= 99);

-- 2. Suppression des insertions directes (prix falsifiables par l'API)
DROP POLICY "Users can create their own pending orders" ON public.orders;
DROP POLICY "Users can insert items into their own pending orders" ON public.order_items;
DROP POLICY "Users can create pending payments for their own orders" ON public.payments;
DROP POLICY "Users can create delivery details for their own pending orders" ON public.deliveries;

REVOKE INSERT ON public.orders, public.order_items, public.payments, public.deliveries
FROM authenticated;

-- 3. Création atomique de commande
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

  -- Verrouille le panier pour éviter une double commande simultanée
  SELECT id INTO v_cart FROM public.carts WHERE user_id = v_user FOR UPDATE;
  IF v_cart IS NULL THEN
    RAISE EXCEPTION 'Votre panier est vide.';
  END IF;

  SELECT COALESCE(SUM(p.price * ci.quantity), 0) INTO v_subtotal
  FROM public.cart_items ci
  JOIN public.products p ON p.id = ci.product_id
  JOIN public.categories c ON c.id = p.category_id
  WHERE ci.cart_id = v_cart AND p.is_active AND p.is_available AND c.is_active;

  IF v_subtotal <= 0 THEN
    RAISE EXCEPTION 'Aucun article disponible dans votre panier.';
  END IF;

  INSERT INTO public.orders (user_id, subtotal_amount, delivery_fee, total_amount, notes)
  VALUES (v_user, v_subtotal, v_fee, v_subtotal + v_fee, NULLIF(TRIM(p_notes), ''))
  RETURNING id, order_number INTO v_order_id, v_order_number;

  INSERT INTO public.order_items (order_id, product_id, product_name, unit_price, quantity)
  SELECT v_order_id, p.id, p.name, p.price, ci.quantity
  FROM public.cart_items ci
  JOIN public.products p ON p.id = ci.product_id
  JOIN public.categories c ON c.id = p.category_id
  WHERE ci.cart_id = v_cart AND p.is_active AND p.is_available AND c.is_active;

  INSERT INTO public.deliveries (
    order_id, delivery_method, recipient_name, recipient_phone,
    address_line, city, delivery_notes
  )
  VALUES (
    v_order_id, p_delivery_method, TRIM(p_recipient_name), TRIM(p_recipient_phone),
    CASE WHEN p_delivery_method = 'delivery' THEN TRIM(p_address_line) END,
    NULLIF(TRIM(p_city), ''), NULLIF(TRIM(p_notes), '')
  );

  INSERT INTO public.payments (order_id, user_id, provider, amount)
  VALUES (v_order_id, v_user, p_payment_provider, v_subtotal + v_fee);

  DELETE FROM public.cart_items WHERE cart_id = v_cart;

  RETURN v_order_number;
END;
$$;

REVOKE EXECUTE ON FUNCTION public.place_order(TEXT, TEXT, TEXT, TEXT, TEXT, TEXT, TEXT)
FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.place_order(TEXT, TEXT, TEXT, TEXT, TEXT, TEXT, TEXT)
TO authenticated;

-- 4. Annulation par le client (uniquement tant que la commande est 'pending')
CREATE OR REPLACE FUNCTION public.cancel_order(p_order_id UUID)
RETURNS VOID
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = ''
AS $$
BEGIN
  UPDATE public.orders
  SET status = 'cancelled'
  WHERE id = p_order_id
    AND user_id = (SELECT auth.uid())
    AND status = 'pending';

  IF NOT FOUND THEN
    RAISE EXCEPTION 'Commande introuvable ou non annulable.';
  END IF;

  UPDATE public.payments SET status = 'failed'
  WHERE order_id = p_order_id AND status = 'pending';
END;
$$;

REVOKE EXECUTE ON FUNCTION public.cancel_order(UUID) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.cancel_order(UUID) TO authenticated;

-- 5. Les enregistrements financiers ne se suppriment pas (annuler/rembourser à la place)
DROP POLICY "Admins can manage all orders" ON public.orders;
DROP POLICY "Admins can manage all payments" ON public.payments;

CREATE POLICY "Admins can view all orders" ON public.orders
FOR SELECT TO authenticated USING (public.is_admin());
CREATE POLICY "Admins can update orders" ON public.orders
FOR UPDATE TO authenticated USING (public.is_admin()) WITH CHECK (public.is_admin());

CREATE POLICY "Admins can view all payments" ON public.payments
FOR SELECT TO authenticated USING (public.is_admin());
CREATE POLICY "Admins can update payments" ON public.payments
FOR UPDATE TO authenticated USING (public.is_admin()) WITH CHECK (public.is_admin());

REVOKE DELETE ON public.orders, public.payments FROM authenticated;
