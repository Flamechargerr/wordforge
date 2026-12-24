"""Generate WordForge's original two-page word ladder handout in two sizes."""
from json import loads
from pathlib import Path
from reportlab.lib import colors
from reportlab.lib.pagesizes import A4, letter
from reportlab.pdfgen import canvas

ROOT = Path(__file__).resolve().parent.parent
DATA = loads((ROOT / "src/lib/wordforge/printable-ladders.json").read_text())
OUT = ROOT / "public/worksheets"
TEAL = colors.HexColor("#103e34")
GREEN = colors.HexColor("#377451")
PALE = colors.HexColor("#edf5ed")
BORDER = colors.HexColor("#b7c8bd")
INK = colors.HexColor("#182d26")

def draw_pdf(size, filename):
    c = canvas.Canvas(str(OUT / filename), pagesize=size, pageCompression=1, invariant=1)
    c.setTitle("WordForge: Six Printable Word Ladders")
    c.setAuthor("WordForge")
    w, h = size
    margin, gap = 36, 12
    grid_width = (w - 2 * margin - gap) / 2
    card_height = 151

    def text(x,y,v,sz=10,face="Helvetica",ink=INK):
        c.setFillColor(ink)
        c.setFont(face,sz)
        c.drawString(x,y,v)

    def header(answer):
        c.setFillColor(TEAL)
        c.roundRect(margin,h-110,w-2*margin,74,12,stroke=0,fill=1)
        text(margin+14,h-57,"WORDFORGE  /  FREE PRINTABLE",9,"Helvetica-Bold",colors.white)
        text(margin+14,h-88,"Word ladder answer key" if answer else "Six printable word ladders",24,"Helvetica-Bold",colors.white)
        if answer:
            text(margin,h-134,"These are example routes. Accept any route that fits the rules and the spaces.")
            text(margin,h-151,"Keep the other three letters in place at every move.")
        else:
            text(margin,h-134,"Change one letter in each move. Use a real four-letter word every time.")
            text(margin,h-151,"Work from Start to Goal. The clues point to one route; other routes can work too.")
            text(margin,h-173,"Name: _________________________________    Date: _________________",9)
        text(margin,35,"wordforge.in/word-ladder/  |  Free for home and classroom printing",8,"Helvetica",GREEN)
        c.setFont("Helvetica",8)
        c.setFillColor(GREEN)
        c.drawRightString(w-margin,35,"2 / 2" if answer else "1 / 2")
        c.linkURL("https://wordforge.in/word-ladder/",(margin,32,margin+130,46),relative=0)

    for answer in (False,True):
        header(answer)
        top=h-190
        for i,puzzle in enumerate(DATA):
            route=puzzle["route"]
            x=margin+(i%2)*(grid_width+gap)
            y=top-(i//2)*(card_height+gap)-card_height
            c.setStrokeColor(BORDER);c.setFillColor(PALE)
            c.roundRect(x,y,grid_width,card_height,9,stroke=1,fill=1)
            text(x+11,y+card_height-19,f"{i+1:02}   {puzzle['name']}",11,"Helvetica-Bold",TEAL)
            text(x+11,y+card_height-38,f"{route[0]}  to  {route[-1]}  /  {len(route)-1} moves",9,"Helvetica-Bold",GREEN)
            if answer:
                text(x+11,y+card_height-62,"  >  ".join(route),10,"Helvetica-Bold")
                for j,(hint,word) in enumerate(zip(puzzle["hints"],route[1:-1])):
                    text(x+11,y+card_height-83-j*15,word+": "+hint,8)
            else:
                for j,hint in enumerate(puzzle["hints"]):
                    row_y=y+card_height-62-j*25
                    for k in range(4):
                        c.setFillColor(colors.white);c.setStrokeColor(BORDER)
                        c.rect(x+11+k*13,row_y-3,12,15,stroke=1,fill=1)
                    text(x+68,row_y+2,hint,8.4)
        c.showPage()
    c.save()

if __name__ == "__main__":
    draw_pdf(A4,"word-ladders-a4.pdf")
    draw_pdf(letter,"word-ladders-letter.pdf")
