const fs = require('fs');
let content = fs.readFileSync('src/components/Hero.tsx', 'utf8');

const target = `                  {/* Inner ring for clean edges */}
                  <div className="absolute inset-0 pointer-events-none ring-1 ring-inset ring-white/10 rounded-2xl z-20"></div>
                </div>
                </div>
              </motion.div>`;

const replacement = `                  {/* Inner ring for clean edges */}
                  <div className="absolute inset-0 pointer-events-none ring-1 ring-inset ring-white/10 rounded-2xl z-20"></div>
                </div>
              </motion.div>`;

content = content.replace(target, replacement);
fs.writeFileSync('src/components/Hero.tsx', content);
