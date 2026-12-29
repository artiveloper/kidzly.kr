"""어린이집 후기의 공개 상태와 한국 시간 기준 일일 제출 제한을 추가한다."""

from alembic import op

revision = "0005"
down_revision = "0004"
branch_labels = None
depends_on = None


def upgrade() -> None:
    op.execute("""
        CREATE TABLE public.daycare_reviews (
            id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
            daycare_code text NOT NULL REFERENCES public.daycares (daycare_code),
            body text NOT NULL CHECK (char_length(btrim(body)) BETWEEN 10 AND 1000),
            status text NOT NULL DEFAULT 'pending'
                CHECK (status IN ('pending', 'approved', 'rejected')),
            created_at timestamptz NOT NULL DEFAULT now(),
            review_day date GENERATED ALWAYS AS
                ((created_at AT TIME ZONE 'Asia/Seoul')::date) STORED,
            browser_key text NOT NULL,
            network_key text NOT NULL,
            UNIQUE (review_day, browser_key),
            UNIQUE (review_day, network_key)
        );

        CREATE INDEX daycare_reviews_daycare_status_idx
            ON public.daycare_reviews (daycare_code, status, created_at DESC, id);
        CREATE INDEX daycare_reviews_pending_idx
            ON public.daycare_reviews (created_at, id) WHERE status = 'pending';

        ALTER TABLE public.daycare_reviews ENABLE ROW LEVEL SECURITY;
        REVOKE ALL ON public.daycare_reviews FROM PUBLIC, anon, authenticated, service_role;
        GRANT SELECT (id, daycare_code, body, status, review_day, created_at)
            ON public.daycare_reviews TO anon, authenticated;
        GRANT SELECT (id, daycare_code, body, status, review_day, created_at),
            INSERT (daycare_code, body, created_at, browser_key, network_key),
            UPDATE (status) ON public.daycare_reviews TO service_role;

        CREATE POLICY daycare_reviews_read_approved ON public.daycare_reviews
            FOR SELECT TO anon, authenticated USING (status = 'approved');
    """)


def downgrade() -> None:
    op.execute("DROP TABLE public.daycare_reviews")
