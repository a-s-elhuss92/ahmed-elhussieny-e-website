import urllib.request
import re

url = "https://html.duckduckgo.com/html/?q=mercedes+distronic+plus+image"
req = urllib.request.Request(url, headers={"User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64)"})
try:
    html = urllib.request.urlopen(req).read().decode("utf-8")
    for img in re.findall(r'src="([^"]+)"', html):
        print(img)
except Exception as e:
    pass
