CREATE TABLE public.filmmaker_registrations (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  email text NOT NULL,
  phone text NOT NULL,
  profile_link text,
  created_at timestamptz NOT NULL DEFAULT now()
);
GRANT ALL ON public.filmmaker_registrations TO service_role;
ALTER TABLE public.filmmaker_registrations ENABLE ROW LEVEL SECURITY;
CREATE INDEX filmmaker_registrations_created_at_idx ON public.filmmaker_registrations (created_at DESC);

CREATE TABLE public.early_access_signups (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  mobile text NOT NULL,
  email text NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now()
);
GRANT ALL ON public.early_access_signups TO service_role;
ALTER TABLE public.early_access_signups ENABLE ROW LEVEL SECURITY;
CREATE INDEX early_access_signups_created_at_idx ON public.early_access_signups (created_at DESC);