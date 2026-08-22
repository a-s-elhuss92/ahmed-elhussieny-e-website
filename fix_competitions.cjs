const fs = require('fs');
let content = fs.readFileSync('src/components/Competitions.tsx', 'utf8');

const regex = /<div className="lg:col-span-3 grid grid-cols-1 md:grid-cols-2 gap-6">([\s\S]*?)\s*<\/div>\s*<\/div>\s*<\/div>\s*<\/div>\s*<\/section>/;

content = content.replace(regex, `<div className="lg:col-span-3 grid grid-cols-1 md:grid-cols-2 gap-6">
            $1
          </div>
        </div>
      </div>
    </section>`);

fs.writeFileSync('src/components/Competitions.tsx', content);
