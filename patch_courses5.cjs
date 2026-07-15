const fs = require('fs');
let content = fs.readFileSync('src/components/Courses.tsx', 'utf8');

content = content.replace(
  /trailerUrl: editingCourse\.trailerUrl \|\| "",\n        trailerUrl: editingCourse\.trailerUrl \|\| "",/,
  'trailerUrl: editingCourse.trailerUrl || "",'
);

fs.writeFileSync('src/components/Courses.tsx', content);
