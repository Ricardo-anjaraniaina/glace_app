-- La table profiles n'avait aucun GRANT : les utilisateurs connectés ne pouvaient
-- pas la lire ("permission denied for table profiles"), donc le contrôle admin
-- et le profil échouaient. Les politiques RLS existantes restent la vraie barrière
-- (chacun ne voit/modifie que sa ligne ; la policy admin voit tout).
GRANT SELECT, INSERT, UPDATE ON public.profiles TO authenticated;
