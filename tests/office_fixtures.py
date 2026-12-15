#!/usr/bin/env python3
"""Write minimal DOCX, XLSX and PPTX files (stdlib only) into the directory given as argv[1]."""
import sys
import zipfile

W = 'xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main"'
S = 'xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main"'
R = 'xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships"'
A = 'xmlns:a="http://schemas.openxmlformats.org/drawingml/2006/main"'
PR = 'xmlns="http://schemas.openxmlformats.org/package/2006/relationships"'


def write(path, files):
    with zipfile.ZipFile(path, "w") as z:
        for name, data in files.items():
            z.writestr(name, data)


out = sys.argv[1]
write(f"{out}/doc.docx", {"word/document.xml": f'<w:document {W}><w:body>'
      '<w:p><w:r><w:t>Boot sequence</w:t></w:r></w:p>'
      '<w:tbl><w:tr><w:tc><w:p><w:r><w:t>stage</w:t></w:r></w:p></w:tc><w:tc><w:p><w:r><w:t>ms</w:t></w:r></w:p></w:tc></w:tr>'
      '<w:tr><w:tc><w:p><w:r><w:t>eBoot</w:t></w:r></w:p></w:tc><w:tc><w:p><w:r><w:t>42</w:t></w:r></w:p></w:tc></w:tr></w:tbl>'
      '<w:p><w:r><w:t>End.</w:t></w:r></w:p></w:body></w:document>'})
write(f"{out}/sheet.xlsx", {
    "xl/workbook.xml": f'<workbook {S} {R}><sheets><sheet name="Power" sheetId="1" r:id="rId1"/></sheets></workbook>',
    "xl/_rels/workbook.xml.rels": f'<Relationships {PR}><Relationship Id="rId1" Target="worksheets/sheet1.xml" Type="x"/></Relationships>',
    "xl/sharedStrings.xml": f'<sst {S}><si><t>mode</t></si><si><t>mA</t></si><si><t>sleep</t></si></sst>',
    "xl/worksheets/sheet1.xml": f'<worksheet {S}><sheetData>'
    '<row r="1"><c r="A1" t="s"><v>0</v></c><c r="B1" t="s"><v>1</v></c></row>'
    '<row r="2"><c r="A2" t="s"><v>2</v></c><c r="C2"><v>0.8</v></c></row></sheetData></worksheet>'})
write(f"{out}/deck.pptx", {
    "ppt/slides/slide1.xml": f'<p:sld xmlns:p="x" {A}><a:p><a:r><a:t>EoSim overview</a:t></a:r></a:p></p:sld>',
    "ppt/slides/slide2.xml": f'<p:sld xmlns:p="x" {A}><a:p><a:r><a:t>Results</a:t></a:r></a:p></p:sld>',
    "ppt/slides/slide10.xml": f'<p:sld xmlns:p="x" {A}><a:p><a:r><a:t>Appendix</a:t></a:r></a:p></p:sld>'})
