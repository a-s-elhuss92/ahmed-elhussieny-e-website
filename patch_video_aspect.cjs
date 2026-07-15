const fs = require('fs');
let content = fs.readFileSync('src/components/Hero.tsx', 'utf8');

content = content.replace(
  'className="mt-8 rounded-2xl overflow-hidden border border-slate-800 shadow-2xl shadow-black/50 max-w-2xl aspect-video bg-slate-950 relative group transition-transform duration-500 hover:scale-[1.02]"',
  'className="mt-8 rounded-2xl overflow-hidden border border-slate-800 shadow-2xl shadow-black/50 max-w-xs md:max-w-sm aspect-[9/16] bg-slate-950 relative group transition-transform duration-500 hover:scale-[1.02]"'
);

content = content.replace(
  'className={`w-full h-full object-cover transition-opacity duration-700 ${isVideoLoaded ? \'opacity-100\' : \'opacity-0\'}`}',
  'className={`w-full h-full object-cover transition-opacity duration-700 ${isVideoLoaded ? \'opacity-100\' : \'opacity-0\'}`}'
);

content = content.replace(
  '<source src="/video4.mp4?v=1783602248348" type="video/mp4" />',
  '<source src="/video4.mp4?v=' + Date.now() + '" type="video/mp4" />'
);

fs.writeFileSync('src/components/Hero.tsx', content);
