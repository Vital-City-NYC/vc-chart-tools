#!/usr/bin/env python3
"""Rebuild vc-chart-tools.js from vc-chart-links-source.html.

The source is one block (comment, <style>, <script>), the form the code had in the
Ghost footer. The .js is the same code: the comment as a JS comment, the CSS injected
by a small function, then the script. Run: python3 build.py
"""
import json, re, sys
from pathlib import Path

here = Path(__file__).parent
src = (here / 'vc-chart-links-source.html').read_text()
m = re.match(r'<!--(.*?)-->\s*<style>\n(.*?)\n</style>\s*<script>\n(.*)\n</script>\s*$', src, re.S)
if not m:
    sys.exit('source layout not recognized')
comment, css, script = m.groups()
lines = comment.strip('\n').split('\n')
head = '/*' + lines[0] + '\n' + '\n'.join('   ' + l.strip() for l in lines[1:]) + ' */\n'
inject = ("(function () {\n  if (document.getElementById('vc-charttools-css')) return;\n"
          "  var s = document.createElement('style');\n  s.id = 'vc-charttools-css';\n"
          "  s.textContent = " + json.dumps(css) + ";\n  document.head.appendChild(s);\n})();\n")
out = head + inject + script + '\n'
if not out.isascii():
    sys.exit('not ASCII: write special characters as \\uXXXX')
(here / 'vc-chart-tools.js').write_text(out)
print('wrote vc-chart-tools.js,', len(out), 'chars')
