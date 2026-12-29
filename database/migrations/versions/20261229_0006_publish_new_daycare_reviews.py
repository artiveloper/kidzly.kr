"""새 어린이집 후기를 접수 즉시 공개한다."""

from alembic import op

revision = "0006"
down_revision = "0005"
branch_labels = None
depends_on = None


def upgrade() -> None:
    op.execute("ALTER TABLE public.daycare_reviews ALTER COLUMN status SET DEFAULT 'approved'")


def downgrade() -> None:
    op.execute("ALTER TABLE public.daycare_reviews ALTER COLUMN status SET DEFAULT 'pending'")
