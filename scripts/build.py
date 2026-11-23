#!/usr/bin/env python3
"""Copy deployable site to dist/, no third-party dependencies."""
from pathlib import Path
import shutil
root=Path(__file__).resolve().parents[1]
out=root/'dist'
if out.exists(): shutil.rmtree(out)
out.mkdir()
shutil.copy2(root/'index.html',out/'index.html')
shutil.copytree(root/'assets',out/'assets')
print('Build ready in:',out)
