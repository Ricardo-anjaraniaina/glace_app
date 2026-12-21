-- Cohérence panier / commande : une commande ne supprime plus en silence les
-- articles indisponibles. Si le panier en contient, la commande est refusée
-- et le client doit retirer ces articles (le total affiché = le total facturé).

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
  IF v_cart IS NULL OR NOT EXISTS (
    SELECT 1 FROM public.cart_items WHERE cart_id = v_cart
  ) THEN
    RAISE EXCEPTION 'Votre panier est vide.';
  END IF;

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
