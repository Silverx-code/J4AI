CREATE TABLE IF NOT EXISTS page_views (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  visitor_id text NOT NULL,
  path text NOT NULL,
  viewed_at timestamp NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS page_views_viewed_at_idx ON page_views (viewed_at);
CREATE INDEX IF NOT EXISTS page_views_path_idx ON page_views (path);
