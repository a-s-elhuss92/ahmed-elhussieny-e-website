import urllib.request
import re
req = urllib.request.Request("https://media.mercedes-benz.com/", headers={"User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64)"})
try:
    html = urllib.request.urlopen(req).read().decode("utf-8")
    for img in re.findall(r'https://[^" >]+\.(?:jpg|png|webp)', html):
        print(img)
except Exception as e:
    print(e)
