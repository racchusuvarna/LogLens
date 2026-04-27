from parser import parse_line
from detector import detect_attack
from collections import defaultdict

def process_file(file_path):
    ip_count = defaultdict(int)
    attack_type_count = defaultdict(int)

    with open(file_path, 'r') as f:
        for line in f:
            log = parse_line(line.strip())
            if log:
                attacks = detect_attack(log)

                if attacks:
                    for attack in attacks:
                        ip_count[log["ip"]] += 1
                        attack_type_count[attack["type"]] += 1

    print("\n📊 FINAL REPORT")
    print("Top Attackers:", dict(ip_count))
    print("Attack Types:", dict(attack_type_count))


if __name__ == "__main__":
    process_file("sample_logs/demo.log")