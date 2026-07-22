from pathlib import Path

IMAGE_DIR = Path("assets/images")
OUTPUT = Path("data/cardData.js")

folders = sorted(
    [p for p in IMAGE_DIR.iterdir() if p.is_dir()],
    key=lambda p: int(p.name)
)

with open(OUTPUT, "w") as f:

    f.write("const CARD_DATA = [\n")

    for folder in folders:

        n = int(folder.name)

        if n == 0:
            answer = 0
        else:
            answer = ((n - 1) % 20) + 1

        f.write(
f'''    {{
        image: "assets/images/{n}/img1000.png",
        answer: {answer},
        difficulty: {answer}
    }},
'''
        )

    f.write("];\n")
