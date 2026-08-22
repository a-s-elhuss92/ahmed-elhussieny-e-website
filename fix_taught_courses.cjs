const fs = require('fs');

let content = fs.readFileSync('src/components/TaughtCourses.tsx', 'utf8');

// Replace any missing bits or adjust styling if necessary.
// It seems fine though.

fs.writeFileSync('src/components/TaughtCourses.tsx', content);
