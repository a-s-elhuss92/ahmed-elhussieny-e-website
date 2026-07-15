import urllib.request
import re

url = "https://html.duckduckgo.com/html/?q=mercedes-benz.com+distronic+plus+dashboard+view"
req = urllib.request.Request(url, headers={"User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64)"})
try:
    html = urllib.request.urlopen(req).read().decode("utf-8")
    for m in re.findall(r'href="(https?://[^"]+)"', html):
        print(m)
except Exception as e:
    print(e)
