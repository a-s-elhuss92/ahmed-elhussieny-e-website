const fs = require('fs');
let content = fs.readFileSync('src/components/InteractiveLab.tsx', 'utf8');
content = content.replace(
  '<div className="bg-slate-950 border border-slate-800/80 rounded-2xl p-5 font-mono text-xs text-emerald-400 overflow-x-auto whitespace-pre leading-relaxed min-h-[300px] shadow-inner select-all max-h-[360px] overflow-y-auto">',
  '<div className="bg-white border-[8px] border-slate-200/80 rounded-xl p-6 font-marker text-[15px] sm:text-base text-blue-900 overflow-x-auto whitespace-pre-wrap leading-relaxed min-h-[300px] shadow-lg select-all max-h-[360px] overflow-y-auto relative" style={{ fontFamily: "\'Kalam\', cursive" }}>\n                {/* subtle whiteboard reflection */}\n                <div className="absolute top-0 right-0 w-32 h-32 bg-white/50 blur-2xl pointer-events-none rounded-full" />'
);
content = content.replace(
  '<span className="animate-pulse bg-emerald-400 inline-block w-1.5 h-3 ml-1"></span>',
  '<span className="animate-pulse bg-blue-900 inline-block w-2 h-4 ml-1 rounded-sm align-middle"></span>'
);
fs.writeFileSync('src/components/InteractiveLab.tsx', content);
