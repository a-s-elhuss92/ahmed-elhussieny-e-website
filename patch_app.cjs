const fs = require('fs');
let content = fs.readFileSync('src/App.tsx', 'utf8');

content = content.replace(
  'import TeachingStatement from "./components/TeachingStatement";',
  'import TeachingStatement from "./components/TeachingStatement";\nimport { DeliveredCourses } from "./components/DeliveredCourses";'
);

content = content.replace(
  '          <TeachingStatement />\n\n          <MorphDivider />',
  '          <TeachingStatement />\n          <DeliveredCourses />\n\n          <MorphDivider />'
);

fs.writeFileSync('src/App.tsx', content);
