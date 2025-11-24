BEGIN;

DO $$
DECLARE
  bid int;
  buid int;
  p RECORD;
  dow int;
  role_prof_id int;
BEGIN
  SELECT business_id INTO bid FROM public.businesses WHERE name = 'Demo Clinic' LIMIT 1;
  SELECT business_unit_id INTO buid FROM public.business_units WHERE business_id = bid AND name = 'Demo Unit' LIMIT 1;

  -- Expandir horas da unidade (dias úteis: 08:00–20:00; sábado: 09:00–16:00)
  FOR dow IN 1..5 LOOP
    UPDATE public.business_unit_hours
    SET opening_time = '08:00', closing_time = '20:00', is_closed = false, updated_at = NOW()
    WHERE business_unit_id = buid AND day_of_week = dow;
  END LOOP;

  UPDATE public.business_unit_hours
  SET opening_time = '09:00', closing_time = '16:00', is_closed = false, updated_at = NOW()
  WHERE business_unit_id = buid AND day_of_week = 6;

  SELECT role_id INTO role_prof_id FROM public.roles WHERE slug = 'profissional' LIMIT 1;

  FOR p IN
    SELECT u.user_id, up.user_professional_id
    FROM public.memberships m
    JOIN public.users u ON u.user_id = m.user_id
    JOIN public.user_professionals up ON up.user_id = u.user_id
    WHERE m.business_id = bid AND m.role_id = role_prof_id
  LOOP
    -- Dias úteis: manhã 09:00–13:00, tarde 13:00–20:00
    FOR dow IN 1..5 LOOP
      -- Manhã
      IF NOT EXISTS (
        SELECT 1 FROM public.professional_schedules
        WHERE business_id = bid AND business_unit_id = buid
          AND user_professional_id = p.user_professional_id
          AND day_of_week = dow AND period_type = 'morning'
      ) THEN
        INSERT INTO public.professional_schedules (
          business_id, business_unit_id, user_professional_id, user_id,
          day_of_week, period_type, start_time, end_time, created_at
        ) VALUES (
          bid, buid, p.user_professional_id, p.user_id,
          dow, 'morning', '09:00', '13:00', NOW()
        );
      ELSE
        UPDATE public.professional_schedules
        SET start_time = LEAST(start_time, '09:00'::time),
            end_time   = GREATEST(end_time,   '13:00'::time),
            updated_at = NOW()
        WHERE business_id = bid AND business_unit_id = buid
          AND user_professional_id = p.user_professional_id
          AND day_of_week = dow AND period_type = 'morning';
      END IF;

      -- Tarde
      IF NOT EXISTS (
        SELECT 1 FROM public.professional_schedules
        WHERE business_id = bid AND business_unit_id = buid
          AND user_professional_id = p.user_professional_id
          AND day_of_week = dow AND period_type = 'afternoon'
      ) THEN
        INSERT INTO public.professional_schedules (
          business_id, business_unit_id, user_professional_id, user_id,
          day_of_week, period_type, start_time, end_time, created_at
        ) VALUES (
          bid, buid, p.user_professional_id, p.user_id,
          dow, 'afternoon', '13:00', '20:00', NOW()
        );
      ELSE
        UPDATE public.professional_schedules
        SET start_time = LEAST(start_time, '13:00'::time),
            end_time   = GREATEST(end_time,   '20:00'::time),
            updated_at = NOW()
        WHERE business_id = bid AND business_unit_id = buid
          AND user_professional_id = p.user_professional_id
          AND day_of_week = dow AND period_type = 'afternoon';
      END IF;
    END LOOP;

    -- Sábado: 09:00–16:00
    IF NOT EXISTS (
      SELECT 1 FROM public.professional_schedules
      WHERE business_id = bid AND business_unit_id = buid
        AND user_professional_id = p.user_professional_id
        AND day_of_week = 6 AND period_type = 'morning'
    ) THEN
      INSERT INTO public.professional_schedules (
        business_id, business_unit_id, user_professional_id, user_id,
        day_of_week, period_type, start_time, end_time, created_at
      ) VALUES (
        bid, buid, p.user_professional_id, p.user_id,
        6, 'morning', '09:00', '16:00', NOW()
      );
    ELSE
      UPDATE public.professional_schedules
      SET start_time = LEAST(start_time, '09:00'::time),
          end_time   = GREATEST(end_time,   '16:00'::time),
          updated_at = NOW()
      WHERE business_id = bid AND business_unit_id = buid
        AND user_professional_id = p.user_professional_id
        AND day_of_week = 6 AND period_type = 'morning';
    END IF;
  END LOOP;
END $$ LANGUAGE plpgsql;

COMMIT;