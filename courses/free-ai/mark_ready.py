"""Add lesson folders to the READY set in build_plans.py (only that line), then rebuild the plans.
Usage: python3 courses/free-ai/mark_ready.py <folder> [<folder> ...]"""
import os, re, subprocess, sys
p = os.path.join(os.path.dirname(os.path.abspath(__file__)), "build_plans.py")
lines = open(p).read().split("\n")
i = next(n for n, l in enumerate(lines) if l.startswith("READY = {"))
for f in sys.argv[1:]:
    if f'"{f}"' not in lines[i]:
        lines[i] = re.sub(r"\}", f', "{f}"}}', lines[i], count=1)
open(p, "w").write("\n".join(lines))
subprocess.run([sys.executable, p], check=True, stdout=subprocess.DEVNULL)
