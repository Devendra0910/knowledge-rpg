import random
import math
import json

positions = []

NUM = 101
WORLD_SIZE = 10000
MIN_DISTANCE = 700

while len(positions) < NUM:
    x = round((random.random() - 0.5) * WORLD_SIZE)
    y = round((random.random() - 0.5) * WORLD_SIZE)

    ok = True

    for p in positions:
        if math.hypot(x - p["x"], y - p["y"]) < MIN_DISTANCE:
            ok = False
            break

    if ok:
        positions.append({"x": x, "y": y})

print("const CARD_SPAWNS = [")
for p in positions:
    print(f"    {{ x: {p['x']}, y: {p['y']} }},")
print("];")
