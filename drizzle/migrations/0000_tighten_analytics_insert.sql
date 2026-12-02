DROP POLICY IF EXISTS analytics_insert_public ON public.analytics;
CREATE POLICY analytics_insert_validated ON public.analytics
FOR INSERT TO anon, authenticated
WITH CHECK (
  length(evento) BETWEEN 1 AND 100
  AND (pagina IS NULL OR length(pagina) <= 500)
  AND (dispositivo IS NULL OR length(dispositivo) <= 100)
  AND (navegador IS NULL OR length(navegador) <= 100)
  AND (sistema_operativo IS NULL OR length(sistema_operativo) <= 100)
  AND (session_id IS NULL OR length(session_id) <= 100)
  AND (metadata IS NULL OR pg_column_size(metadata) <= 8192)
  AND created_at >= now() - interval '5 minutes'
  AND created_at <= now() + interval '5 minutes'
);