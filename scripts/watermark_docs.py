from pathlib import Path
import pypdfium2 as pdfium
from PIL import Image, ImageDraw, ImageFont

INPUT_DIR = Path("assets_private")
OUTPUT_DIR = Path("src/assets/credentials")
OUTPUT_DIR.mkdir(parents=True, exist_ok=True)

WATERMARK_TEXT = "PREVIEW ONLY"
MAX_WIDTH = 1200
JPEG_QUALITY = 80


def load_font(size: int):
    candidates = [
        "C:/Windows/Fonts/arial.ttf",
        "C:/Windows/Fonts/segoeui.ttf",
        "/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf",
    ]
    for candidate in candidates:
        p = Path(candidate)
        if p.exists():
            return ImageFont.truetype(str(p), size)
    return ImageFont.load_default()


def watermark_image(img: Image.Image) -> Image.Image:
    base = img.convert("RGBA")
    w, h = base.size

    font_size = max(24, int(min(w, h) * 0.032))
    font = load_font(font_size)

    diag = int((w**2 + h**2) ** 0.5)
    tile = Image.new("RGBA", (diag * 2, diag * 2), (0, 0, 0, 0))
    draw = ImageDraw.Draw(tile)

    step_x = max(320, int(font_size * 14))
    step_y = max(140, int(font_size * 4.5))

    for y in range(0, tile.height, step_y):
        for x in range(0, tile.width, step_x):
            draw.text((x, y), WATERMARK_TEXT, font=font, fill=(110, 110, 110, 75))

    rotated = tile.rotate(30, resample=Image.Resampling.BICUBIC, expand=False)
    left = (rotated.width - w) // 2
    top = (rotated.height - h) // 2
    cropped = rotated.crop((left, top, left + w, top + h))

    out = Image.alpha_composite(base, cropped).convert("RGB")
    if out.width > MAX_WIDTH:
        ratio = MAX_WIDTH / out.width
        out = out.resize((MAX_WIDTH, int(out.height * ratio)), Image.Resampling.LANCZOS)
    return out


def process_image_file(src: Path, dst: Path):
    with Image.open(src) as img:
        watermarked = watermark_image(img)
        watermarked.save(dst, "JPEG", quality=JPEG_QUALITY, optimize=True)
    print(f"Generated: {dst}")


def process_pdf_file(src: Path, prefix: str, scale: float = 2.0):
    doc = pdfium.PdfDocument(str(src))
    try:
        for page_idx, page in enumerate(doc, start=1):
            bitmap = page.render(scale=scale)
            pil_img = bitmap.to_pil()
            watermarked = watermark_image(pil_img)
            dst = OUTPUT_DIR / f"{prefix}_page_{page_idx}.jpg"
            watermarked.save(dst, "JPEG", quality=JPEG_QUALITY, optimize=True)
            print(f"Generated: {dst}")
    finally:
        doc.close()


def main():
    targets = [
        ("ijazah_censored.png", "ijazah_portfolio_web.jpg"),
        ("ijazah_censored.jpg", "ijazah_portfolio_web.jpg"),
        ("transkrip_censored.png", "transkrip_portfolio_web.jpg"),
        ("transkrip_censored.jpg", "transkrip_portfolio_web.jpg"),
    ]

    for src_name, dst_name in targets:
        src = INPUT_DIR / src_name
        if src.exists():
            process_image_file(src, OUTPUT_DIR / dst_name)

    pdf_targets = [
        ("transkrip_censored.pdf", "transkrip_portfolio_web"),
        ("ijazah_censored.pdf", "ijazah_portfolio_web"),
    ]
    for pdf_name, prefix in pdf_targets:
        src = INPUT_DIR / pdf_name
        if src.exists():
            process_pdf_file(src, prefix)


if __name__ == "__main__":
    main()