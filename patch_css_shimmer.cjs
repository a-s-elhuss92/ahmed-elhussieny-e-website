const fs = require('fs');
let content = fs.readFileSync('src/index.css', 'utf8');

content += `
@keyframes shimmer {
  100% {
    transform: translateX(100%);
  }
}
`;

fs.writeFileSync('src/index.css', content);
