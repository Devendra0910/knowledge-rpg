NUM_FOLDERS = 121

print("const CARD_DATA = [")

for folder in range(NUM_FOLDERS):

    if folder == 0:
        value = 0
    else:
        value = ((folder - 1) % 20) + 1

    print("    {")
    print(f'        image: "assets/images/{folder}/img1000.png",')
    print(f"        answer: {value},")
    print(f"        difficulty: {value}")
    print("    },")

print("];")
