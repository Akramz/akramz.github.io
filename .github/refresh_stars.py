import re
import subprocess
from pathlib import Path

path = Path(__file__).parent.parent / "_data" / "impact.yml"
entry = re.compile(r'(url: "https://github\.com/([^/"]+/[^/"]+)"\n(?:    (?!url:).*\n)*?    stars: )\d+')


def refresh(match):
    stars = subprocess.check_output(["gh", "api", f"repos/{match[2]}", "--jq", ".stargazers_count"], text=True)
    return match[1] + str(int(stars))


path.write_text(entry.sub(refresh, path.read_text()))
