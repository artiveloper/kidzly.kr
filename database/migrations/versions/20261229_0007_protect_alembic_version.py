"""Alembic 리비전 테이블을 공개 API 접근으로부터 보호한다."""

from alembic import op

revision = "0007"
down_revision = "0006"
branch_labels = None
depends_on = None


def upgrade() -> None:
    op.execute(
        "REVOKE ALL PRIVILEGES ON TABLE public.alembic_version "
        "FROM PUBLIC, anon, authenticated"
    )
    op.execute("ALTER TABLE public.alembic_version ENABLE ROW LEVEL SECURITY")


def downgrade() -> None:
    # 롤백 시에도 공개 API 역할에 쓰기 권한을 다시 부여하지 않는다.
    op.execute("ALTER TABLE public.alembic_version DISABLE ROW LEVEL SECURITY")
