"""Run with Blender in background from the PawSpace project."""

import json
import math
from pathlib import Path

import bpy
from mathutils import Vector
from mathutils.geometry import tessellate_polygon

ROOT = Path(__file__).resolve().parents[4]
SOURCE = Path(__file__).resolve().parent
ASSETS = ROOT / "showcase/web/assets"
TAU = math.tau
PALETTE = {
    "wall": "eee8d9",
    "trim": "faf4e6",
    "wood": "9b714f",
    "wood2": "b4855e",
    "wood3": "a77850",
    "wood4": "bc906b",
    "ash": "746756",
    "ash2": "817360",
    "ash3": "796a5c",
    "ash4": "8a7966",
    "walnut": "654c3e",
    "cream": "e4d8bc",
    "linen": "f2ebd9",
    "sand": "d4c3a1",
    "charcoal": "363d3f",
    "screen": "20303a",
    "metal": "a3a8a3",
    "black": "242829",
    "sofa": "78786a",
    "sage": "93a799",
    "teal": "92c5bb",
    "clay": "be846a",
    "rose": "d7aaa0",
    "glass": "c2d6d7",
    "litter": "b5a993",
    "white": "ecebe3",
    "blue": "758fa1",
}


def rgb(c):
    def linear(v):
        x = int(v, 16) / 255
        return x / 12.92 if x <= 0.04045 else ((x + 0.055) / 1.055) ** 2.4

    return tuple(linear(c[i : i + 2]) for i in (0, 2, 4)) + (1,)


def material(key):
    m = bpy.data.materials.get(key)
    if not m:
        m = bpy.data.materials.new(key)
        m.diffuse_color = rgb(PALETTE[key])
        m.use_nodes = True
        shader = m.node_tree.nodes.get("Principled BSDF")
        shader.inputs["Base Color"].default_value = m.diffuse_color
        shader.inputs["Roughness"].default_value = 0.76 if key != "screen" else 0.3
    return m


def group(name):
    c = bpy.data.collections.new(name)
    bpy.context.scene.collection.children.link(c)
    return c


def assembly(label, loc, angle, coll):
    obj = bpy.data.objects.new(label, None)
    coll.objects.link(obj)
    obj.location = loc
    obj.rotation_euler.z = angle
    obj.empty_display_size = 0.08
    return obj


def finish(obj, parent, name, loc, mat):
    obj.name = parent.name + " · " + name
    for coll in list(obj.users_collection):
        coll.objects.unlink(obj)
    parent.users_collection[0].objects.link(obj)
    obj.parent = parent
    obj.location = loc
    obj.data.materials.append(material(mat))
    return obj


def block(p, name, loc, size, mat, bevel=0.015):
    bpy.ops.mesh.primitive_cube_add(size=1)
    obj = bpy.context.object
    for v in obj.data.vertices:
        for j in range(3):
            v.co[j] *= max(0.002, size[j])
    finish(obj, p, name, loc, mat)
    if bevel:
        mod = obj.modifiers.new("Rounded edges", "BEVEL")
        mod.width = min(bevel, min(size) * 0.43)
        mod.segments = 3
        mod = obj.modifiers.new("Planar normals", "WEIGHTED_NORMAL")
    return obj


def disc(p, name, loc, diam, h, mat):
    bpy.ops.mesh.primitive_cylinder_add(vertices=40, radius=0.5, depth=1)
    obj = bpy.context.object
    for v in obj.data.vertices:
        v.co.x *= diam[0]
        v.co.y *= diam[1]
        v.co.z *= h
    return finish(obj, p, name, loc, mat)


def polygon(p, name, points, z, mat):
    mesh = bpy.data.meshes.new(name)
    vs = [Vector((x, y, z)) for x, y in points]
    tris = tessellate_polygon([vs])
    mesh.from_pydata(vs, [], tris)
    mesh.update()
    obj = bpy.data.objects.new(name, mesh)
    return finish(obj, p, name, (0, 0, 0), mat)


def clip(poly, axis, edge, side):
    out = []
    for a, b in zip(poly, poly[1:] + poly[:1]):
        da = (a[axis] - edge) * side
        db = (b[axis] - edge) * side
        if da >= 0:
            out.append(a)
        if (da > 0 and db < 0) or (da < 0 and db > 0):
            t = da / (da - db)
            out.append(tuple(a[i] + (b[i] - a[i]) * t for i in (0, 1)))
    return out


def floorboards(p, pts, bedroom):
    # Split the polygon into triangles before clipping the boards at re-entrant corners.
    shell = polygon(p, "observed floor footprint", pts, -0.006, "walnut")
    sol = shell.modifiers.new("Slab", "SOLIDIFY")
    sol.thickness = 0.055
    tri = [[pts[j] for j in t.vertices] for t in shell.data.polygons]
    verts = []
    faces = []
    indices = []
    for row in range(-25, 26):
        x = row * 0.16
        for col in range(-4, 4):
            y = col * 1.32 + (row % 3) * 0.44
            for source in tri:
                pp = source
                for a, e, s in [
                    (0, x + 0.001, 1),
                    (0, x + 0.159, -1),
                    (1, y + 0.001, 1),
                    (1, y + 1.319, -1),
                ]:
                    pp = clip(pp, a, e, s)
                if len(pp) < 3:
                    continue
                start = len(verts)
                verts.extend((px, py, 0) for px, py in pp)
                faces.append(list(range(start, len(verts))))
                indices.append((row * 7 + col * 13 + row * col) % 4)
    mesh = bpy.data.meshes.new("Fitted planks")
    mesh.from_pydata(verts, [], faces)
    mesh.update()
    obj = bpy.data.objects.new("planks", mesh)
    keys = (
        ["wood", "wood2", "wood3", "wood4"]
        if bedroom
        else ["ash", "ash2", "ash3", "ash4"]
    )
    finish(obj, p, "plank finish", (0, 0, 0), keys[0])
    for k in keys[1:]:
        mesh.materials.append(material(k))
    for face, index in zip(mesh.polygons, indices):
        face.material_index = index


def legs(p, w, d, h, mat):
    for i in [-1, 1]:
        for j in [-1, 1]:
            block(
                p,
                "leg",
                (i * w * 0.43, j * d * 0.4, h * 0.46),
                (0.045, 0.045, h * 0.92),
                mat,
                0.008,
            )


def furniture(p, k, w, d, h, bedroom, idx):
    def b(name, x, y, z, sx, sy, sz, m, r=0.015):
        return block(p, name, (x * w, y * d, z * h), (sx * w, sy * d, sz * h), m, r)

    if k == "bed":
        b("platform", 0, 0, 0.26, 0.97, 0.99, 0.34, "walnut", 0.05)
        b("mattress", 0, 0, 0.57, 1, 1, 0.38, "cream", 0.09)
        b("duvet", 0, -0.09, 0.8, 1, 0.81, 0.24, "linen", 0.065)
        for x in [-0.32, -0.16, 0, 0.16, 0.32]:
            b("quilt seam", x, -0.09, 0.919, 0.003, 0.76, 0.004, "cream", 0)
        for y in [-0.34, -0.18, -0.02, 0.14]:
            b("quilt seam", 0, y, 0.92, 0.95, 0.002, 0.004, "cream", 0)
        b("headboard", 0, 0.485, 0.54, 1, 0.03, 0.92, "walnut", 0.024)
    elif k == "sofa":
        b("base", 0, 0, 0.29, 0.98, 0.97, 0.48, "sofa", 0.08)
        b("upholstered back", 0, 0.4, 0.69, 1, 0.2, 0.62, "sofa", 0.075)
        for x in [-0.46, 0.46]:
            b("arm", x, 0, 0.64, 0.08, 0.98, 0.68, "sofa", 0.08)
        for x in [-0.205, 0.205]:
            b("seat", x, -0.055, 0.55, 0.40, 0.71, 0.27, "sofa", 0.075)
    elif k in ["pillow", "back_cushion"]:
        o = b(
            "cushion",
            0,
            0,
            0.50,
            1,
            1,
            0.96,
            (
                "linen"
                if bedroom
                else ["cream", "rose", "linen", "sage", "sofa"][(idx - 1) % 5]
            )
            if k == "pillow"
            else "sofa",
            0.10,
        )
        if not bedroom:
            o.rotation_euler.x = -0.12
    elif k == "table":
        col = "white" if not bedroom else ("walnut" if idx == 1 else "cream")
        legs(p, w, d, h, "charcoal" if bedroom else "cream")
        b("worktop", 0, 0, 0.955, 1, 1, 0.09, col, 0.02)
    elif k == "chair":
        if bedroom:
            disc(p, "pedestal", (0, 0, h * 0.24), (0.058, 0.058), h * 0.39, "metal")
            for j in range(5):
                a = j * TAU / 5
                rx = math.cos(a)
                ry = math.sin(a)
                o = block(
                    p,
                    "spoke",
                    (rx * w * 0.18, ry * w * 0.18, h * 0.09),
                    (w * 0.38, 0.034, 0.035),
                    "charcoal",
                    0.01,
                )
                o.rotation_euler.z = a
                disc(
                    p,
                    "caster",
                    (rx * w * 0.36, ry * w * 0.36, h * 0.045),
                    (0.052, 0.052),
                    0.055,
                    "black",
                )
        else:
            legs(p, w * 0.90, d * 0.88, h * 0.55, "walnut")
        b(
            "seat",
            0,
            -0.02,
            0.48,
            0.92,
            0.88,
            0.13,
            "charcoal" if bedroom else "walnut",
            0.07,
        )
        b(
            "back",
            0,
            0.37,
            0.74,
            0.87,
            0.11,
            0.51,
            "charcoal" if bedroom else "walnut",
            0.055,
        )
        if bedroom:
            for x in [-0.43, 0.43]:
                b("arm support", x, 0, 0.55, 0.06, 0.06, 0.18, "metal")
                b("arm pad", x, 0, 0.65, 0.1, 0.51, 0.07, "black", 0.02)
    elif k in ["tv", "monitor"]:
        b("foot", 0, 0.02, 0.045, 0.46, 0.96, 0.085, "black")
        b("stand", 0, 0, 0.21, 0.09, 0.26, 0.28, "metal")
        b("bezel", 0, 0, 0.60, 1, 0.25, 0.80, "black", 0.018)
        b("screen", 0, -0.137, 0.60, 0.96, 0.018, 0.74, "screen", 0.005)
    elif k == "cat_kennel":
        shell = "teal" if idx == 2 else "cream"
        b("base", 0, 0, 0.12, 0.96, 1, 0.24, "charcoal", 0.045)
        b("roof", 0, 0, 0.79, 0.91, 0.96, 0.36, shell, 0.065)
        b("back", 0, 0.42, 0.53, 0.93, 0.14, 0.78, shell, 0.05)
        for x in [-0.43, 0.43]:
            b("side wall", x, 0, 0.48, 0.13, 0.94, 0.7, shell, 0.034)
        b("entrance cushion", 0, -0.08, 0.23, 0.74, 0.74, 0.12, "sand", 0.025)
        for j in range(5):
            b(
                "roof vent",
                (j - 2) * 0.105,
                0.08,
                0.971,
                0.042,
                0.34,
                0.013,
                "charcoal",
                0.004,
            )
    elif k == "litter_box":
        disc(p, "round pan", (0, 0, h * 0.39), (w, d), h * 0.72, "sand")
        disc(
            p,
            "litter surface",
            (0, 0, h * 0.76),
            (w * 0.91, d * 0.91),
            h * 0.04,
            "litter",
        )
        bpy.ops.mesh.primitive_torus_add(
            major_segments=48, minor_segments=10, major_radius=1, minor_radius=0.055
        )
        obj = bpy.context.object
        for v in obj.data.vertices:
            v.co.x *= w * 0.47
            v.co.y *= d * 0.47
            v.co.z *= h * 2
        finish(obj, p, "rounded lip", (0, 0, h * 0.82), "cream")
    elif k in [
        "rug",
        "keyboard",
        "mouse",
        "computer_case",
        "box",
        "storage_box",
        "drawer_unit",
        "board",
    ]:
        col = {
            "rug": "sand",
            "keyboard": "charcoal",
            "mouse": "black",
            "computer_case": "charcoal",
            "box": "sand",
            "storage_box": "sage",
            "drawer_unit": "white",
            "board": "walnut",
        }[k]
        b(k, 0, 0, 0.5, 1, 1, 1, col, 0.025)
        if k == "drawer_unit":
            for z in [0.22, 0.52, 0.82]:
                b("drawer pull", 0, -0.51, z, 0.32, 0.04, 0.045, "metal")
        if k == "storage_box":
            b("lid", 0, 0, 0.94, 1.02, 1.02, 0.10, "white")
        if k == "keyboard":
            for y in [-0.3, -0.1, 0.1, 0.3]:
                b("key row", 0, y, 1, 0.9, 0.11, 0.12, "metal", 0.001)
    elif k == "floor_lamp":
        disc(p, "base", (0, 0, 0.026), (w * 0.75, d * 0.75), 0.045, "charcoal")
        disc(p, "stem", (0, 0, h * 0.46), (0.025, 0.025), h * 0.91, "metal")
        disc(p, "shade", (0, 0, h * 0.92), (w, d), h * 0.13, "cream")


def scan_bounds(folder, n, z):
    import bmesh

    bpy.ops.wm.obj_import(
        filepath=str(folder / "textured_mesh" / (n + ".obj")),
        forward_axis="Y",
        up_axis="Z",
        use_split_objects=False,
        use_split_groups=False,
    )
    meshes = list(bpy.context.selected_objects)
    corners = []
    for obj in meshes:
        bm = bmesh.new()
        bm.from_mesh(obj.data)
        bm.transform(obj.matrix_world)
        bmesh.ops.bisect_plane(
            bm,
            geom=list(bm.verts) + list(bm.edges) + list(bm.faces),
            plane_co=(0, 0, z),
            plane_no=(0, 0, 1),
            clear_outer=True,
            dist=0.00001,
        )
        xyz = [v.co.copy() for v in bm.verts]
        bm.free()
        corners.extend(
            [
                Vector(tuple(fn(v[i] for v in xyz) for i in range(3)))
                for fn in [min, max]
            ]
        )
    return [
        Vector(tuple(fn(v[i] for v in corners) for i in range(3))) for fn in [min, max]
    ]


def architecture(objects, bedroom, ground, cut, coll, upper):
    # The horizontal and vertical axes are explicit in the MultiScan OBB schema.
    def rect(label, center, angle, width, depth, bottom, top, key, collection):
        if top <= bottom + 0.001 or width <= 0.001:
            return
        p = assembly(label, (*center, bottom), angle, collection)
        block(
            p,
            "surface",
            (0, 0, (top - bottom) / 2),
            (width, depth, top - bottom),
            key,
            0.007,
        )

    obs = {o["label"]: o["obb"] for o in objects}
    openings = ["door.1", "bifold_door.1"] if bedroom else ["window.1"]
    for label, b in obs.items():
        typ = label.split(".")[0]
        x, y, z = b["centroid"]
        w, h, d = b["axesLengths"]
        angle = math.atan2(b["normalizedAxes"][1], b["normalizedAxes"][0])
        if typ != "wall":
            continue
        if w < d:
            w, d = d, w
            angle += math.pi / 2
        a = Vector((math.cos(angle), math.sin(angle)))
        side = Vector((-a.y, a.x))
        pos = Vector((x, y))
        bot = ground
        top = z + h / 2
        # Use doorway/window spans only on their matching wall.
        hole = (
            {"wall.1": "door.1", "wall.4": "bifold_door.1"}.get(label)
            if bedroom
            else ("window.1" if label == "wall.2" else None)
        )
        spans = [(-w / 2, w / 2, bot, top)]
        if hole:
            ob = obs[hole]
            mid = (Vector(ob["centroid"][:2]) - pos).dot(a)
            ow, oh, od = ob["axesLengths"]
            left = max(-w / 2, mid - max(ow, od) / 2)
            right = min(w / 2, mid + max(ow, od) / 2)
            bottom = max(bot, ob["centroid"][2] - oh / 2)
            high = min(top, ob["centroid"][2] + oh / 2)
            spans = [
                (-w / 2, left, bot, top),
                (right, w / 2, bot, top),
                (left, right, bot, bottom),
                (left, right, high, top),
            ]
        for left, right, bottom, high in spans:
            c = pos + a * ((left + right) / 2)
            rect(label, c, angle, right - left, d, bottom, min(cut, high), "wall", coll)
            rect(
                label + " upper",
                c,
                angle,
                right - left,
                d,
                max(cut, bottom),
                high,
                "wall",
                upper,
            )
            if bottom <= ground + 0.025:
                rect(
                    label + " skirting",
                    c,
                    angle,
                    right - left,
                    d + 0.018,
                    ground,
                    ground + 0.075,
                    "trim",
                    coll,
                )
    for label in openings:
        b = obs[label]
        x, y, z = b["centroid"]
        w, h, d = b["axesLengths"]
        ang = math.atan2(b["normalizedAxes"][1], b["normalizedAxes"][0])
        base = z - h / 2
        end = z + h / 2
        p = assembly(label, (x, y, base), ang, coll)
        visible = min(cut, end) - base
        if label.startswith("window"):
            block(p, "glazing", (0, 0, visible / 2), (w, 0.018, visible), "glass")
            for u in [-0.48, 0, 0.48]:
                block(
                    p, "frame", (u * w, 0, visible / 2), (0.045, 0.06, visible), "trim"
                )
            block(p, "sill", (0, 0, 0.015), (w + 0.07, 0.20, 0.05), "trim")
            for i in range(4):
                block(
                    p,
                    "blind slat",
                    (0, 0.035, visible - 0.075 * i),
                    (w - 0.05, 0.045, 0.03),
                    "cream",
                    0.004,
                )
        else:
            count = 2 if label.startswith("bifold") else 1
            for i in range(count):
                block(
                    p,
                    "door leaf",
                    (w * ((i + 0.5) / count - 0.5), 0, visible / 2),
                    (w / count - 0.012, 0.048, visible),
                    "cream",
                )
            disc(p, "knob", (w * 0.33, 0.045, 0.92), (0.048, 0.048), 0.045, "metal")
        rect(
            label + " upper",
            (x, y),
            ang,
            w,
            0.048,
            cut,
            end,
            "glass" if label.startswith("window") else "cream",
            upper,
        )


def run(sid):
    n = f"scene_{sid}_00"
    bedroom = sid == "00073"
    folder = ROOT / "data/multiscan/scans" / n
    out = SOURCE / n
    out.mkdir(exist_ok=True)
    objects = json.loads((folder / (n + ".annotations.json")).read_text())["objects"]
    floor = next(o["obb"] for o in objects if o["label"] == "floor.1")
    ground = floor["centroid"][2] + (0.005 if bedroom else -0.030)
    cut = floor["centroid"][2] + 1.6
    bpy.ops.wm.read_factory_settings(use_empty=True)
    lo, hi = scan_bounds(folder, n, cut)
    bpy.ops.wm.read_factory_settings(use_empty=True)
    scene = bpy.context.scene
    scene.unit_settings.system = "METRIC"
    scene["source"] = "MultiScan / 3dlg-hcvc / " + n
    scene["model"] = "Editable approximation in aligned scan coordinates, metres."
    arch = group("Architecture")
    furn = group("Furniture")
    pets = group("Pet zone")
    upper = group("Upper walls • full height")
    rig = group("Presentation")
    upper.hide_viewport = True
    upper.hide_render = True
    if bedroom:
        pts = [
            (-2.01, -1.19),
            (0.39, -1.19),
            (0.39, -1.92),
            (1.81, -1.92),
            (1.81, 1.92),
            (-2.01, 1.92),
        ]
        ang = 0
    else:
        pts = [
            (-1.89, -1.78),
            (1.96, -1.78),
            (1.96, 1.76),
            (-1.10, 1.76),
            (-1.15, 2.77),
            (-1.82, 2.77),
            (-1.82, 1.25),
            (-2.24, 0.70),
            (-2.60, -0.65),
            (-1.52, -0.72),
        ]
        ang = math.radians(14)
    floorboards(
        assembly("Floor · fitted outline", (0, 0, ground), ang, arch), pts, bedroom
    )
    architecture(objects, bedroom, ground, cut, arch, upper)
    kinds = {
        "bed",
        "sofa",
        "pillow",
        "back_cushion",
        "chair",
        "table",
        "computer_case",
        "monitor",
        "tv",
        "keyboard",
        "mouse",
        "cat_kennel",
        "litter_box",
        "rug",
        "storage_box",
        "drawer_unit",
        "box",
        "floor_lamp",
        "board",
    }
    for o in objects:
        label = o["label"]
        k, idx = label.rsplit(".", 1)
        if k not in kinds:
            continue
        b = o["obb"]
        w, h, d = b["axesLengths"]
        x, y, z = b["centroid"]
        ang = math.atan2(b["normalizedAxes"][1], b["normalizedAxes"][0])
        bottom = z - h / 2
        if k in ["chair", "sofa", "tv", "monitor", "cat_kennel"]:
            a = math.atan2(b["front"][1], b["front"][0]) + math.pi / 2
            if abs(math.sin(a - ang)) > 0.7:
                w, d = d, w
            ang = a
        if k == "bed":
            ang = 0
        if bedroom and label == "table.2":
            h = -0.435 - bottom
        # Keep floor-standing products supported where scan bounds run slightly below the floor.
        if k in [
            "bed",
            "sofa",
            "chair",
            "table",
            "litter_box",
            "cat_kennel",
            "drawer_unit",
            "rug",
            "floor_lamp",
        ]:
            bottom = max(ground + 0.003, bottom)
        p = assembly(
            label,
            (x, y, bottom),
            ang,
            pets if k in ["cat_kennel", "litter_box"] else furn,
        )
        p["multiscan_object_id"] = o["objectId"]
        p["scan_obb_dimensions_m"] = b["axesLengths"]
        furniture(p, k, w, d, h, bedroom, int(idx))
    if not bedroom:
        # Unlabelled bowls are visible on the original window-side mat. Locations are visually fitted.
        rug = next(o["obb"] for o in objects if o["label"] == "rug.1")
        z = ground + 0.003 + rug["axesLengths"][1]
        for j, (x, y, diam) in enumerate(
            [(1.91, 0.15, 0.16), (1.91, -0.13, 0.12), (1.93, -0.38, 0.18)]
        ):
            bowl = assembly("Feeding bowl " + str(j + 1), (x, y, z), 0, pets)
            bowl["source"] = "Visual fit to textured scan"
            disc(bowl, "base", (0, 0, 0.023), (diam, diam), 0.046, "metal")
            disc(
                bowl,
                "interior",
                (0, 0, 0.047),
                (diam * 0.80, diam * 0.80),
                0.006,
                "walnut" if j == 0 else "glass",
            )
    if bedroom:
        b = next(o["obb"] for o in objects if o["label"] == "curtain.1")
        x, y, z = b["centroid"]
        w, h, d = b["axesLengths"]
        bottom = z - h / 2
        visible = cut - bottom
        p = assembly("Curtain", (x, y, bottom), 0, arch)
        for j in range(26):
            block(
                p,
                "fold",
                ((j / 25 - 0.5) * w, 0.02 * math.cos(j * math.pi), visible / 2),
                (w / 25 + 0.015, 0.05, visible),
                "linen" if j % 2 else "cream",
                0.022,
            )
    scene.world = bpy.data.worlds.new("Daylight")
    scene.world.use_nodes = True
    bg = scene.world.node_tree.nodes["Background"]
    bg.inputs[0].default_value = (0.85, 0.87, 0.90, 1)
    bg.inputs[1].default_value = 0.73

    def light(name, loc, power, size):
        a = bpy.data.lights.new(name, "AREA")
        a.energy = power
        a.shape = "DISK"
        a.size = size
        ob = bpy.data.objects.new(name, a)
        rig.objects.link(ob)
        ob.location = loc
        ob.rotation_euler = (
            (Vector((0, 0, ground)) - ob.location).to_track_quat("-Z", "Y").to_euler()
        )

    light("Softbox", (-3, -4, 6), 460, 6)
    light("Fill", (4, 2, 5), 260, 5)
    scene.render.engine = "CYCLES"
    scene.cycles.samples = 18
    scene.cycles.use_denoising = True
    scene.render.resolution_x = 1000
    scene.render.resolution_y = 900
    scene.render.resolution_percentage = 100
    scene.render.image_settings.file_format = "PNG"
    scene.view_settings.view_transform = "AgX"
    bpy.context.preferences.filepaths.save_version = 0
    center = (lo + hi) / 2
    span = max(hi.x - lo.x, hi.y - lo.y)
    bbox = [
        Vector((x, y, z))
        for x in (lo.x, hi.x)
        for y in (lo.y, hi.y)
        for z in (lo.z, hi.z)
    ]
    for view, offset in [("top", (0, 0, 2.5)), ("oblique", (0.55, -0.65, 1.85))]:
        cd = bpy.data.cameras.new(view)
        cam = bpy.data.objects.new(view, cd)
        rig.objects.link(cam)
        scene.camera = cam
        cam.location = center + Vector(offset) * span
        cam.rotation_euler = (center - cam.location).to_track_quat("-Z", "Y").to_euler()
        rot = cam.rotation_euler.to_matrix().transposed()
        campts = [rot @ (c - center) for c in bbox]
        cd.type = "ORTHO"
        cd.ortho_scale = (
            max(
                max(v.x for v in campts) - min(v.x for v in campts),
                (max(v.y for v in campts) - min(v.y for v in campts)) * 1000 / 900,
            )
            * 1.12
        )
        if not bedroom and view == "top":
            import sys

            sys.path.insert(0, str(SOURCE))
            from living_room_view import align_camera

            align_camera(cam, objects)
        scene.render.filepath = str(out / (view + ".png"))
        bpy.ops.render.render(write_still=True)
    for screen in bpy.data.screens:
        for a in screen.areas:
            if a.type == "VIEW_3D":
                sp = a.spaces.active
                sp.region_3d.view_rotation = cam.rotation_euler.to_quaternion()
                sp.region_3d.view_location = center
                sp.region_3d.view_distance = span * 1.65
                sp.region_3d.view_perspective = "ORTHO"
                sp.overlay.show_overlays = False
                sp.shading.color_type = "MATERIAL"
    bpy.ops.object.select_all(action="DESELECT")
    bpy.context.view_layer.objects.active = None
    bpy.ops.wm.save_as_mainfile(filepath=str(out / (n + ".blend")), compress=True)
    bpy.ops.export_scene.gltf(
        filepath=str(ASSETS / (n + "-replica.glb")),
        export_format="GLB",
        use_visible=True,
        export_lights=False,
        export_cameras=False,
        export_extras=True,
        export_apply=True,
    )


for sid in ["00083", "00073"]:
    run(sid)
