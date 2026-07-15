import urllib.request
import re
url = "https://html.duckduckgo.com/html/?q=mercedes-benz+distronic+plus+filetype:jpg"
req = urllib.request.Request(url, headers={'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64)'})
html = urllib.request.urlopen(req).read().decode('utf-8')
for match in re.findall(r'href="([^"]+\.jpg)"', html):
    if "mercedes" in match:
        print(match)
