const fs = require('fs');
let content = fs.readFileSync('firestore.rules', 'utf8');

content = content.replace(
  "(!('videoUrl' in data) || (data.videoUrl is string && data.videoUrl.size() <= 512));",
  "(!('videoUrl' in data) || (data.videoUrl is string && data.videoUrl.size() <= 512)) &&\n             (!('trailerUrl' in data) || (data.trailerUrl is string && data.trailerUrl.size() <= 512));"
);

fs.writeFileSync('firestore.rules', content);
