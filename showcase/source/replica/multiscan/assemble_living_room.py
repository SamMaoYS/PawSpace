"""Compose the case 83 demo plates and export editable measurement coordinates."""

import json
import math
from pathlib import Path
from PIL import Image, ImageDraw, ImageFont
from living_room_view import CENTER, WIDTH, MOVE, wall_angle, world

HERE = Path(__file__).resolve().parent
CASE = HERE / "scene_00083_00"
OUT = CASE / "demo"
ROOT = HERE.parents[3]
name = CASE.name
ann = json.loads(
    (ROOT / "data/multiscan/scans" / name / (name + ".annotations.json")).read_text()
)["objects"]
objects = {o["label"]: o["obb"] for o in ann}
angle = wall_angle(ann)
W, H = 1800, 1620
mag = W / WIDTH
ink = "#192F36"
muted = "#4D656B"
paper = "#F7F6F0"
green = "#066A61"
coral = "#A74929"
blue = "#265C91"
fontpath = "/System/Library/Fonts/Hiragino Sans GB.ttc"


def text(draw, xy, string, size, color=ink, bold=False, anchor="la"):
    font = ImageFont.truetype(fontpath, size, index=1 if bold else 0)
    draw.text(xy, string, font=font, fill=color, anchor=anchor)


def uv(xy):
    return world(xy, -angle)


def px(v):
    return ((v[0] - CENTER[0]) * mag + W / 2, H / 2 - (v[1] - CENTER[1]) * mag)


def point(label):
    return uv(objects[label]["centroid"][:2])


def footprint(label, offset=(0, 0)):
    b = objects[label]
    c = b["centroid"]
    a = b["normalizedAxes"]
    w, _, d = b["axesLengths"]
    corners = []
    for i, j in [(-1, -1), (1, -1), (1, 1), (-1, 1)]:
        p = uv([c[k] + i * w * a[k] / 2 + j * d * a[6 + k] / 2 for k in (0, 1)])
        corners.append((p[0] + offset[0], p[1] + offset[1]))
    return corners


def projection(p, a, b):
    x, y = b[0] - a[0], b[1] - a[1]
    t = max(0, min(1, ((p[0] - a[0]) * x + (p[1] - a[1]) * y) / (x * x + y * y)))
    return (a[0] + t * x, a[1] + t * y)


def gap(a, b):
    pairs = []
    for p in a:
        for q, r in zip(b, b[1:] + b[:1]):
            pairs.append((p, projection(p, q, r)))
    for p in b:
        for q, r in zip(a, a[1:] + a[:1]):
            pairs.append((projection(p, q, r), p))
    ends = min(pairs, key=lambda t: math.dist(*t))
    return {"metres": math.dist(*ends), "endpoints_uv": ends}


def line(d, ends, color):
    xy = [px(q) for q in ends]
    d.line(xy, fill="white", width=18)
    d.line(xy, fill=color, width=9)
    for x, y in xy:
        d.ellipse(
            (x - 11, y - 11, x + 11, y + 11), fill=color, outline="white", width=4
        )


def pin(draw, q, n):
    x, y = px(q)
    r = 42
    draw.ellipse((x - r, y - r, x + r, y + r), fill=green, outline="white", width=4)
    text(draw, (x, y), str(n), 54, "white", True, "mm")


def plate(k, title):
    im = Image.new("RGB", (1920, 1080), paper)
    d = ImageDraw.Draw(im)
    text(d, (64, 34), "PAWSPACE   /   MULTISCAN 83", 25, green, True)
    text(d, (64, 80), title, 50, ink, True)
    text(d, (1856, 54), k, 25, muted, False, "ra")
    d.line((64, 1016, 1856, 1016), fill="#C9D1C9", width=2)
    text(d, (64, 1031), "MultiScan   ·   scene_00083_00   ·   CC BY-NC 4.0", 21, muted)
    return im, d


def picture(im, asset, box):
    x, y, w, h = box
    asset = asset.copy()
    asset.thumbnail((w, h), Image.Resampling.LANCZOS)
    im.paste(asset, (x + (w - asset.width) // 2, y + (h - asset.height) // 2))


def save(im, name):
    im.save(OUT / name, quality=94, subsampling=0)


scan = Image.open(OUT / "scan-top.png").convert("RGB")
base = Image.open(CASE / "top.png").convert("RGB")
proposed = Image.open(OUT / "plan-B.png").convert("RGB")
assert scan.size == base.size == proposed.size == (W, H)
items = [
    ("电视桌旁猫窝", point("cat_kennel.2")),
    ("猫砂盆", point("litter_box.1")),
    ("窗边食水碗", uv((1.91, -0.13))),
    ("沙发旁猫窝", point("cat_kennel.1")),
    ("单椅", point("chair.1")),
    ("沙发", point("sofa.1")),
]
layer = Image.new("RGBA", (W, H))
ld = ImageDraw.Draw(layer)
for i, (_, q) in enumerate(items, 1):
    pin(ld, q, i)
layer.save(OUT / "annotation-overlay.png")
marked = base.copy()
marked.paste(layer, (0, 0), layer)
im, d = plate("01 / 03", "客厅现状与宠物用品分布")
text(d, (110, 170), "原始纹理扫描", 31, ink, True)
text(d, (980, 170), "可编辑虚拟副本", 31, ink, True)
picture(im, scan, (64, 223, 880, 652))
picture(im, marked, (976, 223, 880, 652))
for i, (label, _) in enumerate(items):
    x = 96 + (i % 3) * 595
    y = 887 + (i // 3) * 56
    text(d, (x, y), str(i + 1).zfill(2), 27, green, True)
    text(d, (x + 60, y), label, 29)
save(im, "01-room-map.jpg")
# The 1.6 m overhead cutaway gives a clear baseline for local pet-use decisions.
im, d = plate("02 / 03", "三个需要核对的宠物区域")
regions = [
    (
        "休息区",
        "电视桌旁的猫窝",
        "对照窝口朝向与前方地垫，",
        "检查进出和取放垫子的空间。",
        (-0.42, 1.34),
        1.75,
    ),
    (
        "清洁区",
        "猫砂盆与收纳箱",
        "比较盆沿到椅子的净距，",
        "再核对蹲下和移出砂盆的空间。",
        (1.39, 0.97),
        1.70,
    ),
    (
        "喂食区",
        "窗边食水碗",
        "从碗垫外缘看添水的位置，",
        "核对伸手和端碗是否方便。",
        (1.58, -0.50),
        1.68,
    ),
]
for i, (group, title, s1, s2, center, width) in enumerate(regions):
    cx, cy = px(center)
    half = width * mag / 2
    crop = scan.crop(
        (round(cx - half), round(cy - half), round(cx + half), round(cy + half))
    )
    crop.save(OUT / f"detail-{i + 1}.png")
    x = 64 + i * 603
    text(d, (x, 180), group, 29, green, True)
    picture(im, crop, (x, 241, 560, 510))
    text(d, (x, 776), title, 35, ink, True)
    text(d, (x, 850), s1, 28, muted)
    text(d, (x, 902), s2, 28, muted)
save(im, "02-pet-zones.jpg")
metrics = {}
im, d = plate("03 / 03", "把椅子挪开，清砂和沙发起座各有多少余量？")
targets = [("litter_box.1", "椅子到砂盆", green), ("sofa.1", "椅子到沙发", coral)]
for idx, (key, off, asset) in enumerate([("A", (0, 0), base), ("B", MOVE, proposed)]):
    x = 64 + idx * 914
    text(
        d,
        (x + 30, 173),
        "A   扫描时的摆位" if idx == 0 else "B   单椅向左移 65 cm、向下移 25 cm",
        31,
        ink,
        True,
    )
    layer = Image.new("RGBA", (W, H))
    dr = ImageDraw.Draw(layer)
    metrics[key] = {}
    for label, desc, color in targets:
        m = gap(footprint("chair.1", off), footprint(label))
        metrics[key][label] = m
        line(dr, m["endpoints_uv"], color)
    layer.save(OUT / f"dimensions-{key}-overlay.png")
    marked = asset.copy()
    marked.paste(layer, (0, 0), layer)
    picture(im, marked, (x, 234, 870, 625))
    for j, (label, desc, color) in enumerate(targets):
        text(d, (x + 40 + j * 420, 858), desc, 27, color, True)
        text(
            d,
            (x + 40 + j * 420, 904),
            f"{round(100 * metrics[key][label]['metres'])} cm",
            39,
            ink,
            True,
        )
text(d, (1856, 1031), "模型水平投影的最近边距，按厘米取整。", 21, muted, False, "ra")
save(im, "03-layout-comparison.jpg")
analysis = {
    "source": name,
    "units": "m",
    "angle_degrees": math.degrees(angle),
    "coordinate_system": "u parallel to wall.1, v up the displayed plan; origin at scan world XY origin",
    "pins": items,
    "chair_displacement_uv": MOVE,
    "B_status": "Proposed digital layout; no on-site validation",
    "method": "Minimum Euclidean distance between disjoint oriented object bounding rectangles projected to the floor, using axesLengths[0,2] and normalizedAxes[0:3,6:9].",
    "measured_gaps": metrics,
}
(OUT / "measurements.json").write_text(
    json.dumps(analysis, indent=2, ensure_ascii=False) + "\n"
)
print(metrics)
# Refresh the two overview images already linked by the project.
small = Image.new("RGB", (1600, 770), paper)
dr = ImageDraw.Draw(small)
for j, (label, asset) in enumerate(
    [("00083   /   MultiScan", scan), ("00083   /   PawSpace virtual replica", base)]
):
    text(dr, (j * 800 + 16, 8), label, 27)
    picture(small, asset, (j * 800, 48, 800, 720))
small.save(CASE / "comparison-top.jpg", quality=94)
canvas = Image.new("RGB", (1200, 1130), paper)
for i, path in enumerate(
    [CASE / "comparison-top.jpg", HERE / "scene_00073_00/comparison-top.jpg"]
):
    picture(canvas, Image.open(path), (0, i * 565, 1200, 565))
canvas.save(HERE / "both-cases.jpg", quality=92)
