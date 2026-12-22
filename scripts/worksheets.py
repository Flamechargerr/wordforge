"""Optional maintainer utility. Regenerate the checked-in PDFs with ReportLab 4."""
import json
from pathlib import Path
from reportlab.lib.pagesizes import A4, LETTER
from reportlab.lib.colors import HexColor
from reportlab.lib.utils import simpleSplit
from reportlab.pdfgen.canvas import Canvas

ROOT = Path(__file__).resolve().parents[1]
OUTPUT = ROOT / "public/worksheets"
OUTPUT.mkdir(exist_ok=True)
INK = HexColor("#12372E")


def sheet_pdf(sheet, size, label):
    width, height = size
    pdf = Canvas(str(OUTPUT / f"{sheet['id']}-{label}.pdf"), pagesize=size, invariant=1)
    pdf.setTitle(sheet["title"] + " | WordForge")
    pdf.setAuthor("WordForge")

    def line(y, text, size=11, bold=False, x=40):
        pdf.setFont("Helvetica-Bold" if bold else "Helvetica", size)
        pdf.drawString(x, height - y, text)

    def paragraph(y, text):
        for row in simpleSplit(text, "Helvetica", 11, width - 82):
            line(y, row)
            y += 15

    for answers in [False, True]:
        pdf.setFillColor(INK)
        pdf.setStrokeColor(INK)
        line(48, "WORDFORGE    /    " + sheet["level"].upper(), 11, True)
        line(48, "ANSWER KEY   2/2" if answers else "ACTIVITY   1/2", 10, True, width-145)
        line(86, sheet["title"], 25, True)
        paragraph(112, sheet["task"])
        items = sheet["items"]
        pdf.setFillColor(HexColor("#ECF5ED"))
        pdf.roundRect(36, height-202, width-72, 55, 9, stroke=0, fill=1)
        pdf.setFillColor(INK)
        for i, word in enumerate(sorted(word for word, _ in items)):
            line(169 + (i//4)*20, word, 11, True, 50+(i%4)*(width-94)/4)
        for i, (word, clue) in enumerate(items):
            y = 230 + 51*i
            line(y, f"{i+1}.  {clue}")
            if answers:
                line(y+21, word, 12, True, 57)
            else:
                pdf.line(57, height-y-24, 258, height-y-24)
        line(649, "Take it further", 13, True)
        paragraph(670, sheet["extend"])
        if not answers:
            for y in (706, 732):
                pdf.line(40, height-y, width-40, height-y)
        else:
            paragraph(711, sheet["notes"])
        line(height-27, "wordforge.in/worksheets/    |    Free for personal and classroom use", 9)
        pdf.showPage()
    pdf.save()


for sheet in json.loads((ROOT / "src/lib/wordforge/worksheets.json").read_text()):
    for size, label in [(A4, "a4"), (LETTER, "letter")]:
        sheet_pdf(sheet, size, label)
