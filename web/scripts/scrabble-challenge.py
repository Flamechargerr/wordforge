"""Optional maintainer utility for the checked-in free printables (ReportLab 4)."""
import json
from pathlib import Path

from reportlab.lib.colors import HexColor
from reportlab.lib.pagesizes import A4, LETTER
from reportlab.lib.utils import simpleSplit
from reportlab.pdfgen.canvas import Canvas

ROOT = Path(__file__).resolve().parents[1]
ITEMS = json.loads((ROOT / "src/lib/wordforge/scrabble-challenge.json").read_text())
INK = HexColor("#12372E")

for size, label in [(A4, "a4"), (LETTER, "letter")]:
    width, height = size
    target = ROOT / "public/worksheets" / f"scrabble-scoring-{label}.pdf"
    pdf = Canvas(str(target), pagesize=size, invariant=1)
    pdf.setTitle("Scrabble scoring challenge | WordForge")
    pdf.setAuthor("WordForge")
    pdf.setSubject("Five Scrabble scoring questions with a worked answer key")

    def line(y, text, x=42, font_size=11, bold=False):
        pdf.setFont("Helvetica-Bold" if bold else "Helvetica", font_size)
        pdf.drawString(x, height - y, text)

    def paragraph(y, text, x=42):
        for row in simpleSplit(text, "Helvetica", 11, width - x - 42):
            line(y, row, x)
            y += 16
        return y

    for answers in [False, True]:
        pdf.setFillColor(INK)
        pdf.setStrokeColor(INK)
        line(50, "WORDFORGE   /   " + ("ANSWER KEY  2/2" if answers else "ACTIVITY  1/2"), font_size=11, bold=True)
        line(88, "Scrabble scoring challenge", font_size=24, bold=True)
        paragraph(116, "Use standard English Scrabble values. Each question starts independently. Assume only the board bonuses and crossing words specified.")
        if not answers:
            line(166, "Name: _____________________________________")
        for i, item in enumerate(ITEMS):
            y = 207 + 92 * i
            line(y, f"{i + 1}.", bold=True)
            if answers:
                line(y, item["answer"], 62, font_size=12, bold=True)
                paragraph(y + 21, item["working"], 62)
            else:
                next_y = paragraph(y, item["question"], 62)
                pdf.line(62, height - next_y - 10, width - 115, height - next_y - 10)
                pdf.line(62, height - next_y - 28, width - 115, height - next_y - 28)
        line(height - 63, "Check face values at wordforge.in/scrabble-score/.", font_size=10, bold=True)
        line(height - 43, "Board bonuses are not included in the checker. Free for personal and classroom use.", font_size=9)
        pdf.showPage()

    pdf.save()
