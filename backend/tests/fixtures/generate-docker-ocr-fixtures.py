#!/usr/bin/env python3
"""Create plain-text, conspicuously fictional OCR fixtures. No real ID data."""
import sys
from pathlib import Path
from PIL import Image, ImageDraw, ImageFilter, ImageFont

target = Path(sys.argv[1])
target.mkdir(parents=True, exist_ok=True)
font = ImageFont.load_default(size=44)


def render(lines):
    image = Image.new("RGB", (1400, 510), "white")
    draw = ImageDraw.Draw(image)
    for index, line in enumerate(lines):
        draw.text((48, 38 + index * 75), line, font=font, fill="black")
    return image


for index, name in enumerate(("ALPHA", "BRAVO", "CHARLIE", "DELTA", "ECHO", "FOXTROT"), 1):
    kind = "senior" if index <= 3 else "pwd"
    title = "SENIOR CITIZEN ID" if kind == "senior" else "PWD ID"
    details = [
        f"Name: SYNTHETIC {name}",
        f"ID No: QA-{71000 + index}",
        f"Date of Birth: {'1950' if kind == 'senior' else '1990'}-01-02",
    ]
    front = render(["SYNTHETIC QA ONLY - NOT A REAL ID", title, *details])
    back = render(["SYNTHETIC QA ONLY - NOT A REAL ID", "FICTIONAL CARD BACK", *details])
    front.save(target / f"{index}-front.png")
    back.save(target / f"{index}-back.png")
    if index == 1:
        front.filter(ImageFilter.GaussianBlur(radius=20)).save(target / "blurred.png")

render(["SYNTHETIC SOFTWARE REPORT", "Computer maintenance update", "Restart the application when ready"]).save(target / "non-id.png")
