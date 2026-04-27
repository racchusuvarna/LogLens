import re

log_pattern = re.compile(
    r'(?P<ip>\S+) - - \[(?P<time>.*?)\] '
    r'"(?P<method>\S+) (?P<path>\S+) (?P<protocol>\S+)" '
    r'(?P<status>\d{3}) \S+ "(?P<agent>.*?)"'
)

def parse_line(line):
    match = log_pattern.match(line)
    if match:
        return match.groupdict()
    return None