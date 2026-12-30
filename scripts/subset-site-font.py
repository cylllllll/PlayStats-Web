"""Create a compact, renamed subset of the bundled display font for the static site."""
from pathlib import Path
from fontTools import subset
from fontTools.ttLib import TTFont

root = Path(__file__).resolve().parents[1]
folder = root / "public/fonts"
font = TTFont(folder / "SmileySans-Oblique.woff2")
text = "".join(path.read_text() for path in (root / "src").rglob("*")
               if path.is_file() and path.suffix in {".ts", ".tsx", ".txt", ".css"})
options = subset.Options()
options.name_IDs = ["*"]
options.name_languages = ["*"]
subsetter = subset.Subsetter(options=options)
subsetter.populate(unicodes=set(map(ord, text)) | set(range(32, 256)))
subsetter.subset(font)
names = {1: "PlayStats Display", 3: "PlayStats Display Regular web subset",
         4: "PlayStats Display Regular", 6: "PlayStatsDisplay-Regular",
         16: "PlayStats Display"}
for record in font["name"].names:
    if record.nameID in names:
        record.string = names[record.nameID].encode(record.getEncoding())
font.save(folder / "PlayStatsDisplay-Regular.woff2")
