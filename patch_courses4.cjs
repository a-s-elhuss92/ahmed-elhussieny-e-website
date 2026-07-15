const fs = require('fs');
let content = fs.readFileSync('src/components/Courses.tsx', 'utf8');

content = content.replace(
  "imageUrl: editingCourse.imageUrl || \"\",",
  "imageUrl: editingCourse.imageUrl || \"\",\n        trailerUrl: editingCourse.trailerUrl || \"\","
);

fs.writeFileSync('src/components/Courses.tsx', content);
