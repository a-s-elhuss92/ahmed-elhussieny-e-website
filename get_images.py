import urllib.request
import re

url = "https://www.mercedes-benz.com/en/innovation/autonomous-driving/distronic/"
req = urllib.request.Request(url, headers={"User-Agent": "Mozilla/5.0"})
try:
    html = urllib.request.urlopen(req).read().decode("utf-8")
    images = re.findall(r'https://[^" >]+(?:jpg|png|webp)', html)
    print("Found:", set(images))
except Exception as e:
    print(e)
