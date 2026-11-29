"""Shared plan camera for the MultiScan 83 baseline and the demo renders."""

import math

CENTER = (-0.28, 0.48)  # In metres along/across the TV wall.
WIDTH = 5.75
MOVE = (-0.65, -0.25)  # Proposed chair offset in wall-local metres.


# Proposed pet layout in the same wall-aligned frame: centre (u, v) in metres,
# followed by the turn relative to each scanned item's orientation in radians.
PET_PLACEMENTS = {
    "cat_kennel.2": (1.54, 0.66, -math.pi / 2),
    "rug.2": (-1.31, -1.31, math.pi / 2),
    "rug.3": (-0.46, 0.99, 0),  # dark grid mat directly in front of the tray
    "litter_box.1": (-0.46, 1.43, 0),
}


def wall_angle(objects):
    axis = next(o["obb"]["normalizedAxes"] for o in objects if o["label"] == "wall.1")
    return math.atan2(axis[1], axis[0])


def world(uv, angle):
    u, v = uv
    return (
        u * math.cos(angle) - v * math.sin(angle),
        u * math.sin(angle) + v * math.cos(angle),
    )


def align_camera(camera, objects):
    angle = wall_angle(objects)
    camera.location = (*world(CENTER, angle), 10)
    camera.rotation_euler = (0, 0, angle)
    camera.data.type = "ORTHO"
    camera.data.ortho_scale = WIDTH
