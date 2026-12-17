-- 1. Table des livraisons / retraits (1:1 avec orders)
CREATE TABLE public.deliveries (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  order_id UUID NOT NULL UNIQUE
    REFERENCES public.orders(id)
    ON DELETE CASCADE,
  delivery_method TEXT NOT NULL
    CHECK (delivery_method IN ('pickup', 'delivery')),
  recipient_name TEXT NOT NULL,
  recipient_phone TEXT NOT NULL,
  address_line TEXT,
  city TEXT,
  delivery_notes TEXT,
  status TEXT NOT NULL DEFAULT 'pending'
    CHECK (status IN ('pending', 'assigned', 'in_transit', 'delivered', 'failed')),
  scheduled_at TIMESTAMPTZ,
  delivered_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),

  CHECK (delivery_method = 'pickup' OR address_line IS NOT NULL)
);

-- 2. Index
CREATE INDEX idx_deliveries_status ON public.deliveries(status);

-- 3. Trigger updated_at
CREATE TRIGGER set_deliveries_updated_at
BEFORE UPDATE ON public.deliveries
FOR EACH ROW
EXECUTE FUNCTION public.handle_updated_at();

-- 4. RLS
ALTER TABLE public.deliveries ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view deliveries for their own orders"
ON public.deliveries FOR SELECT TO authenticated
USING (
  EXISTS (
    SELECT 1 FROM public.orders
    WHERE orders.id = deliveries.order_id
      AND orders.user_id = (SELECT auth.uid())
  )
);

CREATE POLICY "Users can create delivery details for their own pending orders"
ON public.deliveries FOR INSERT TO authenticated
WITH CHECK (
  status = 'pending'
  AND EXISTS (
    SELECT 1 FROM public.orders
    WHERE orders.id = deliveries.order_id
      AND orders.user_id = (SELECT auth.uid())
      AND orders.status = 'pending'
  )
);

-- 5. Privilèges SQL
GRANT SELECT, INSERT ON public.deliveries TO authenticated;
