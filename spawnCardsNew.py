import random
import math

positions = []

NUM = 121
MIN_DISTANCE = 500
MAX_WORLD_COORDINATE = 9500

for index in range(NUM):

    # Folder -> answer
    if index == 0:
        answer = 0
    else:
        answer = ((index - 1) % 20) + 1

    # Distance allowed from origin
    max_radius =  800 + answer * 500

    while True:

        angle = random.uniform(0, 2 * math.pi)
        radius = random.uniform(0, max_radius)

        x = round(radius * math.cos(angle))
        y = round(radius * math.sin(angle))

        if abs(x) > MAX_WORLD_COORDINATE or abs(y) > MAX_WORLD_COORDINATE:
            continue

        ok = True

        for p in positions:
            #print(math.hypot(x - p["x"], y - p["y"]))
            if math.hypot(x - p["x"], y - p["y"]) < MIN_DISTANCE:
                ok = False
                break

        if ok:
            print(x,y)
            positions.append({
                "x": x,
                "y": y
            })
            break

print("const CARD_SPAWNS = [")
for p in positions:
    print(f"    {{ x: {p['x']}, y: {p['y']} }},")
print("];")
