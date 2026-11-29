"""Render the existing room and a proposal using its two cages, TV carpet and litter tray."""
from math import cos, sin
import sys
from pathlib import Path

import bpy

HERE = Path(__file__).resolve().parent
sys.path.insert(0, str(HERE))
from living_room_view import PET_PLACEMENTS

ASSETS = HERE.parents[2] / "web" / "assets" / "final"
bpy.ops.wm.open_mainfile(filepath=str(HERE / "scene_00083_00" / "scene_00083_00.blend"))
scene = bpy.context.scene
plan = bpy.data.objects["top"]
angle = plan.rotation_euler.z


def place(label, u, v, turn=0):
    # Move an entire object assembly in the frame of the wall-aligned plan.
    obj = bpy.data.objects[label]
    obj.location.x = u * cos(angle) - v * sin(angle)
    obj.location.y = u * sin(angle) + v * cos(angle)
    obj.rotation_euler.z += turn
    return obj


def render(camera, name):
    scene.camera = camera
    scene.render.filepath = str(ASSETS / (name + ".webp"))
    bpy.ops.render.render(write_still=True)


scene.render.resolution_x = 1200
scene.render.resolution_y = 1080
scene.render.resolution_percentage = 100
scene.cycles.samples = 12
scene.render.image_settings.file_format = "WEBP"
scene.render.image_settings.quality = 92
render(plan, "pet-layout-existing")
# Keep the white carrier, window feeding mat and furniture in place.
for label, coordinates in PET_PLACEMENTS.items():
    obj = place(label, *coordinates)
    if label == "rug.2":
        obj.location.z = bpy.data.objects["rug.3"].location.z
render(plan, "pet-placement-plan")
render(bpy.data.objects["oblique"], "pet-placement-room")
bpy.ops.export_scene.gltf(filepath=str(ASSETS / "pet-placement.glb"), export_format="GLB",
                          use_visible=True, export_cameras=False, export_lights=False, export_apply=True)
