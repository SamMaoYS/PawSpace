"""Generate registered scan, baseline and proposed overhead views for case 83."""

import json
import sys
from pathlib import Path
import bpy
import bmesh
from mathutils import Vector

HERE = Path(__file__).resolve().parent
sys.path.insert(0, str(HERE))
from living_room_view import align_camera, wall_angle, world, MOVE

CASE = HERE / "scene_00083_00"
OUT = CASE / "demo"
OUT.mkdir(exist_ok=True)
SCAN = HERE.parents[3] / "data/multiscan/scans/scene_00083_00"
name = SCAN.name
objects = json.loads((SCAN / (name + ".annotations.json")).read_text())["objects"]
blend = CASE / (name + ".blend")
bpy.ops.wm.open_mainfile(filepath=str(blend))
s = bpy.context.scene
cam = bpy.data.objects["top"]
align_camera(cam, objects)
s.camera = cam
s.render.resolution_x = 1800
s.render.resolution_y = 1620
s.render.resolution_percentage = 100
s.render.filepath = str(CASE / "top.png")
bpy.context.preferences.filepaths.save_version = 0
bpy.ops.wm.save_as_mainfile(filepath=str(blend), compress=True)
bpy.ops.render.render(write_still=True)
chair = bpy.data.objects["chair.1"]
chair.location += Vector((*world(MOVE, wall_angle(objects)), 0))
s.render.filepath = str(OUT / "plan-B.png")
bpy.ops.render.render(write_still=True)
# Reconstruct the scan cutaway from source geometry using exactly the same camera.
bpy.ops.wm.read_factory_settings(use_empty=True)
s = bpy.context.scene
bpy.ops.wm.obj_import(
    filepath=str(SCAN / "textured_mesh" / (name + ".obj")),
    forward_axis="Y",
    up_axis="Z",
    use_split_objects=False,
    use_split_groups=False,
)
cut = next(o["obb"]["centroid"][2] for o in objects if o["label"] == "floor.1") + 1.6
for ob in list(bpy.context.selected_objects):
    bm = bmesh.new()
    bm.from_mesh(ob.data)
    bm.transform(ob.matrix_world)
    bmesh.ops.bisect_plane(
        bm,
        geom=list(bm.verts) + list(bm.edges) + list(bm.faces),
        plane_co=(0, 0, cut),
        plane_no=(0, 0, 1),
        clear_outer=True,
        dist=0.00001,
    )
    bm.to_mesh(ob.data)
    bm.free()
    ob.matrix_world.identity()
for m in bpy.data.materials:
    if not m.use_nodes:
        continue
    tex = next(
        (n for n in m.node_tree.nodes if n.type == "TEX_IMAGE" and n.image), None
    )
    if not tex:
        continue
    em = m.node_tree.nodes.new("ShaderNodeEmission")
    links = m.node_tree.links
    links.new(tex.outputs["Color"], em.inputs["Color"])
    links.new(
        em.outputs[0],
        next(n for n in m.node_tree.nodes if n.type == "OUTPUT_MATERIAL").inputs[
            "Surface"
        ],
    )
s.world = bpy.data.worlds.new("Neutral")
s.world.use_nodes = True
s.world.node_tree.nodes["Background"].inputs[0].default_value = (0.82, 0.84, 0.86, 1)
s.world.node_tree.nodes["Background"].inputs[1].default_value = 0.8
cam = bpy.data.objects.new("Top · aligned to TV wall", bpy.data.cameras.new("Plan"))
s.collection.objects.link(cam)
align_camera(cam, objects)
s.camera = cam
s.render.engine = "CYCLES"
s.cycles.samples = 6
s.view_settings.view_transform = "Standard"
s.render.resolution_x = 1800
s.render.resolution_y = 1620
s.render.resolution_percentage = 100
s.render.filepath = str(OUT / "scan-top.png")
bpy.ops.render.render(write_still=True)
