CREATE TABLE IF NOT EXISTS subscribers (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  email text NOT NULL UNIQUE,
  subscribed_at timestamp NOT NULL DEFAULT now(),
  consent_at timestamp NOT NULL DEFAULT now()
);
