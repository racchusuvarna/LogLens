from parser import parse_line

line = '127.0.0.1 - - [10/Oct/2023:13:55:36 +0530] "GET /login.php HTTP/1.1" 401 2326 "Mozilla/5.0"'

result = parse_line(line)

print(result)