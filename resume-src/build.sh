#!/bin/sh
# Render resume-src/resume-{zh,en}.html to assets/*.pdf, dropping blank trailing pages
cd "D:/Users/wies.chang/claude/PersonalInfo"
E="/c/Program Files (x86)/Microsoft/Edge/Application/msedge.exe"
for l in zh en; do
  U=$(echo $l | tr a-z A-Z)
  "$E" --headless=new --disable-gpu --no-pdf-header-footer --print-to-pdf="D:/Users/wies.chang/claude/PersonalInfo/assets/Wies-Chang-Resume-$U.pdf" "file:///D:/Users/wies.chang/claude/PersonalInfo/resume-src/resume-$l.html" 2>/dev/null
done
sleep 2
# Drop trailing blank pages Edge sometimes adds
python -c "
from pypdf import PdfReader, PdfWriter
for l in ['ZH','EN']:
    f=f'assets/Wies-Chang-Resume-{l}.pdf'; r=PdfReader(f); w=PdfWriter()
    pages=list(r.pages)
    while len(pages)>1 and not pages[-1].extract_text().strip(): pages.pop()
    for pg in pages: w.add_page(pg)
    w.add_metadata({'/Title': 'Weiyu (Wies) Chang - Resume' if l=='EN' else '±iºû¦Ð Wies Chang ¼i¾ú', '/Author': 'Weiyu (Wies) Chang'})
    w.write(f)
"
echo "Built assets/Wies-Chang-Resume-ZH.pdf and -EN.pdf"
