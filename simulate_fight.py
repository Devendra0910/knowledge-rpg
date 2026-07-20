import random
import sys,time,math

PLAYER_ATTACK = int(sys.argv[1])
PLAYER_DEFENSE = int(sys.argv[2])

ENEMY_ATTACK = int(sys.argv[3])
ENEMY_DEFENSE = int(sys.argv[4])

HP = 100
GAMES = 100000


def perform_attack(attack_level, defense_level):
    damage = 0

    for _ in range(5):
        attack = random.randint(0, attack_level)
        defense = random.randint(0, defense_level)

        if attack > defense:
            damage += attack

    return damage


def battle():
    player_hp = HP
    enemy_hp = HP

    while True:

        # Enemy attacks first
        player_hp -= perform_attack(ENEMY_ATTACK, PLAYER_DEFENSE)
        if player_hp <= 0:
            return False

        # Player attacks
        enemy_hp -= perform_attack(PLAYER_ATTACK, ENEMY_DEFENSE)
        if enemy_hp <= 0:
            return True


wins = 0

for _ in range(GAMES):
    if battle():
        wins += 1

print(f"Player Wins : {wins}")
print(f"Enemy Wins  : {GAMES - wins}")
print(f"Win Rate    : {100 * wins / GAMES:.2f}%")
