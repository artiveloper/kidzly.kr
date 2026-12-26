"""Copy missing project documents without following nested directory links."""
from pathlib import Path
import sys

source = Path(__file__).resolve().parents[1] / "assets/project-docs"
target = Path(sys.argv[1]).resolve(strict=True)
for item in sorted(source.rglob("*.md")):
    relative = item.relative_to(source)
    dest = target / relative
    if any((target / part).is_symlink() for part in relative.parents):
        raise SystemExit(f"경로 충돌 {relative}")
    dest.parent.mkdir(parents=True, exist_ok=True)
    try:
        with dest.open("xb") as out:
            out.write(item.read_bytes())
        print("설치됨", relative)
    except FileExistsError:
        print("건너뜀", relative)
