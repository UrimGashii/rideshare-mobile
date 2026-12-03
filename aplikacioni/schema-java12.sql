-- Java 12: mbrojtja e pranimit dhe vendeve.
-- Ekzekutoje pasi te jene ekzekutuar schema-java10.sql dhe schema-java11.sql.

DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM pg_constraint
    WHERE conrelid = 'udhetimet'::regclass
      AND contype = 'c'
      AND pg_get_constraintdef(oid) LIKE '%vende >= 0%'
  ) THEN
    ALTER TABLE udhetimet
      ADD CONSTRAINT udhetimet_vende_nonnegative CHECK (vende >= 0);
  END IF;
END $$;

CREATE INDEX IF NOT EXISTS kerkesat_pranim_idx
  ON kerkesat (id, status, udhetim_id);

SELECT k.id, k.udhetim_id, k.udhetar_id, k.status, u.vende
FROM kerkesat k JOIN udhetimet u ON u.id = k.udhetim_id
ORDER BY k.id;
