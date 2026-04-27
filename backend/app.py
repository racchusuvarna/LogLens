from flask import Flask, request, jsonify
from parser import parse_line
from detector import detect_attack
from collections import defaultdict
from datetime import datetime
from geoip import get_country
import os
from flask_cors import CORS

app = Flask(__name__)
CORS(app)

UPLOAD_FOLDER = "uploads"
os.makedirs(UPLOAD_FOLDER, exist_ok=True)


def process_file(file_path):
    ip_count = defaultdict(int)
    attack_type_count = defaultdict(int)
    timeline = defaultdict(int)

    with open(file_path, 'r') as f:
        for line in f:
            log = parse_line(line.strip())
            if log:
                attacks = detect_attack(log)

                if attacks:
                    # Count attacks per IP and type
                    for attack in attacks:
                       country = get_country(log["ip"])
                       ip_with_country = f"{log['ip']} ({country})"
                       ip_count[ip_with_country] += 1 
                       attack_type_count[attack["type"]] += 1

                    # 📈 Timeline logic (attacks per hour)
                    try:
                        # Example: 10/Oct/2023:13:55:36 +0530
                        time_str = log["time"].split()[0]  # remove timezone
                        dt = datetime.strptime(time_str, "%d/%b/%Y:%H:%M:%S")
                        hour = dt.strftime("%H:00")
                        timeline[hour] += 1
                    except:
                        pass

    return {
        "top_attackers": dict(ip_count),
        "attack_types": dict(attack_type_count),
        "timeline": dict(timeline)
    }


@app.route('/demo')
def demo():
    result = process_file("sample_logs/demo.log")
    return jsonify(result)


@app.route('/upload', methods=['POST'])
def upload_file():
    file = request.files['file']
    path = os.path.join(UPLOAD_FOLDER, file.filename)
    file.save(path)

    result = process_file(path)

    return jsonify(result)


if __name__ == "__main__":
    app.run(debug=True)