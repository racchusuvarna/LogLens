import json
import re
from collections import defaultdict

# load signatures
with open("signatures.json") as f:
    signatures = json.load(f)

# store failed attempts
failed_attempts = defaultdict(int)

def detect_attack(log):
    attacks = []

    # pattern-based attacks
    for sig in signatures:
        if re.search(sig["pattern"], log["path"], re.IGNORECASE):
            attacks.append({
                "type": sig["type"],
                "severity": sig["severity"]
            })

    # brute force detection
    if log["status"] == "401":
        failed_attempts[log["ip"]] += 1

        if failed_attempts[log["ip"]] > 2:  # threshold (you can increase later)
            attacks.append({
                "type": "brute_force",
                "severity": "high"
            })

    return attacks