import re
import shutil
from pathlib import Path

file = Path("app/feeds.ts")

if not file.exists():
    raise FileNotFoundError("找不到 app/feeds.ts，请在项目根目录运行")

text = file.read_text(encoding="utf-8")

def find_end(s, start):
    depth = 0
    quote = None
    escape = False
    i = start

    while i < len(s):
        c = s[i]
        n = s[i + 1] if i + 1 < len(s) else ""

        if quote:
            if escape:
                escape = False
            elif c == "\\":
                escape = True
            elif c == quote:
                quote = None
        elif c in ("'", '"', '`'):
            quote = c
        elif c == "/" and n == "/":
            i = s.find("\n", i)
            if i == -1:
                return -1
        elif c == "/" and n == "*":
            i = s.find("*/", i + 2)
            if i == -1:
                return -1
            i += 1
        elif c == "[":
            depth += 1
        elif c == "]":
            depth -= 1
            if depth == 0:
                return i

        i += 1

    return -1

matches = list(re.finditer(r'\bentries\s*:\s*\[', text))
ranges = []

for m in matches:
    start = text.find("[", m.start(), m.end())
    end = find_end(text, start)

    if end == -1:
        raise ValueError("数组结构异常，已停止修改")

    ranges.append((start, end))

# 自动备份
backup = Path("app/feeds.ts.before-clear")
shutil.copy2(file, backup)

# 从后向前清空，避免位置偏移
for start, end in reversed(ranges):
    text = text[:start + 1] + text[end:]

file.write_text(text, encoding="utf-8")

print(f"完成！共清空 {len(ranges)} 个分组。")
print(f"原文件备份：{backup}")