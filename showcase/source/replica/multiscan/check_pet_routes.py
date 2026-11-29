"""Check and draw walking bands on the living-room plan. Run after place_tray_and_cage.py."""
import json
import math
from pathlib import Path

import numpy as np
from PIL import Image, ImageDraw
import trimesh
from scipy.spatial import ConvexHull

from living_room_view import CENTER, WIDTH, PET_PLACEMENTS, wall_angle, world

HERE = Path(__file__).resolve().parent
WEB = HERE.parents[2] / "web" / "assets" / "final"
ANN = HERE.parents[3] / "data/multiscan/scans/scene_00083_00/scene_00083_00.annotations.json"
objects = json.loads(ANN.read_text())["objects"]
angle = wall_angle(objects)
plan = Image.open(WEB / "pet-placement-plan.webp").convert("RGBA")
w, h = plan.size
scale = w / WIDTH

# Each line ends at a standing position short of the furniture or supply.
junction = (-0.82, -0.29)
routes = [
    [(-1.86, 0.15), junction, (0.15, -0.29), (0.96, -0.34), (1.10, -0.39)],  # bowls
    [junction, (-1.14, 0.60), (-1.14, 1.16)],  # tray
    [(0.96, -0.34), (0.93, 0.63)],  # window-side cage
    [(0.15, -0.29), (0.15, -0.48)],  # sofa
    [junction, (-0.83, -0.53)],  # sofa-side carrier and carpet
]


def px(point):
    return (round(w / 2 + (point[0] - CENTER[0]) * scale),
            round(h / 2 - (point[1] - CENTER[1]) * scale))


def footprint(obj, offset=(0, 0)):
    b = obj["obb"]
    a, lengths = b["normalizedAxes"], b["axesLengths"]
    u, v = world(b["centroid"][:2], -angle)
    u, v, turn = PET_PLACEMENTS.get(obj["label"], (u, v, 0))
    result = []
    for i, j in [(-1, -1), (1, -1), (1, 1), (-1, 1)]:
        vec = [(i * a[k] * lengths[0] + j * a[6 + k] * lengths[2]) / 2 for k in (0, 1)]
        x, y = world(vec, turn - angle)
        result.append(px((u + x + offset[0], v + y + offset[1])))
    return result


def mask():
    return Image.new("L", (w, h), 0)


def path_band(drawing, radius, colour):
    for route in routes:
        points = [px(p) for p in route]
        drawing.line(points, fill=colour, width=2 * radius + 1)
        for x, y in points:
            drawing.ellipse((x-radius, y-radius, x+radius, y+radius), fill=colour)


# Check a conservative raster cover of a 60 cm band, including round turns.
band = mask()
path_band(ImageDraw.Draw(band), math.ceil(.30 * scale) + 1, 255)
occupied = np.array(band) > 0
room = trimesh.load(WEB / "pet-placement.glb", force="scene")
floor = mask()
floor_draw = ImageDraw.Draw(floor)
floor_node = next(n for n in room.graph.nodes_geometry if "observed floor footprint" in n)
matrix, geom = room.graph[floor_node]
mesh = room.geometry[geom]
vertices = trimesh.transform_points(mesh.vertices, matrix)
floor_xy = [px(world((x, -z), -angle)) for x, _, z in vertices]
for tri in mesh.faces:
    floor_draw.polygon([floor_xy[i] for i in tri], fill=255)
if np.any(occupied & (np.array(floor) == 0)):
    raise ValueError("Walking band leaves the reconstructed floor")

item_masks = {}
chair_sweep = mask()
for obj in objects:
    label = obj["label"]
    if label.split(".")[0] in {"ceiling", "ceiling_light", "floor", "light_switch", "window_blinds"}:
        continue
    shape = mask()
    polygon = footprint(obj)
    if label == "chair.1":
        # The convex hull covers every position in a straight 25 cm pull toward the sofa.
        points = np.array(polygon + footprint(obj, (0, -.25)))
        polygon = [tuple(points[i]) for i in ConvexHull(points).vertices]
        ImageDraw.Draw(chair_sweep).polygon(polygon, fill=255)
    ImageDraw.Draw(shape).polygon(polygon, fill=255)
    item_masks[label] = np.array(shape) > 0
    if np.any(occupied & (np.array(shape) > 0)):
        raise ValueError("Walking band crosses " + label)

for label in PET_PLACEMENTS:
    item = item_masks[label]
    if np.any(item & (np.array(floor) == 0)):
        raise ValueError(label + " leaves the modelled floor")
    for other, obstacle in item_masks.items():
        if other != label and np.any(item & obstacle):
            raise ValueError(label + " intersects " + other)

# The visually fitted feeding bowls sit on the window mat; also check each bowl directly.
for x, y, diameter in [(1.91, .15, .16), (1.91, -.13, .12), (1.93, -.38, .18)]:
    cx, cy = px(world((x, y), -angle))
    r = math.ceil(scale * diameter / 2)
    shape = mask()
    ImageDraw.Draw(shape).ellipse((cx-r, cy-r, cx+r, cy+r), fill=255)
    if np.any(occupied & (np.array(shape) > 0)):
        raise ValueError("Walking band crosses a feeding bowl")

ink = Image.new("RGBA", plan.size)
ink.paste((228, 158, 41, 140), mask=chair_sweep)
d = ImageDraw.Draw(ink)
path_band(d, round(.30 * scale), (27, 155, 145, 92))
for route in routes:
    d.line([px(p) for p in route], fill=(248, 255, 245, 245), width=4, joint="curve")
    x, y = px(route[-1])
    d.ellipse((x-5, y-5, x+5, y+5), fill="white")
Image.alpha_composite(plan, ink).convert("RGB").save(WEB / "pet-walking-routes.webp", quality=94)
print("60 cm bands fit inside the modelled floor and clear all tested objects and the 25 cm chair sweep.")
