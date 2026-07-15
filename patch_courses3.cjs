const fs = require('fs');
let content = fs.readFileSync('src/components/Courses.tsx', 'utf8');

content = content.replace(
  "setEditingCourse({ title: '', description: '', price: 0, imageUrl: '', videoUrl: '' });",
  "setEditingCourse({ title: '', description: '', price: 0, imageUrl: '', videoUrl: '', trailerUrl: '' });"
);

content = content.replace(
  "imageUrl: editingCourse.imageUrl || \"\",",
  "imageUrl: editingCourse.imageUrl || \"\",\n        trailerUrl: editingCourse.trailerUrl || \"\","
);

const trailerInput = `
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-1">Trailer Video URL (Optional, MP4)</label>
                  <input type="url" value={editingCourse.trailerUrl || ''} onChange={e => setEditingCourse({...editingCourse, trailerUrl: e.target.value})} className="w-full bg-slate-900 border border-slate-700 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-blue-500" placeholder="https://example.com/trailer.mp4" />
                </div>
              </div>
              <div className="flex justify-end pt-4">
`;

content = content.replace(
  '<div className="flex justify-end pt-4">',
  trailerInput
);

const courseCardImageHtml = `
                  <div className="h-48 bg-slate-900 relative overflow-hidden group/video">
                    {course.trailerUrl ? (
                      <video 
                        src={course.trailerUrl} 
                        className="absolute inset-0 w-full h-full object-cover opacity-0 group-hover/video:opacity-100 transition-opacity duration-500 z-10" 
                        muted 
                        loop 
                        playsInline
                        onMouseEnter={(e) => (e.target as HTMLVideoElement).play().catch(() => {})}
                        onMouseLeave={(e) => {
                          (e.target as HTMLVideoElement).pause();
                          (e.target as HTMLVideoElement).currentTime = 0;
                        }}
                      />
                    ) : null}
                    {course.imageUrl ? (
                      <img src={course.imageUrl} alt={course.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center">
                        <BookOpen className="w-16 h-16 text-slate-700" />
                      </div>
                    )}
                    <div className="absolute top-4 right-4 bg-slate-900/80 backdrop-blur-sm px-3 py-1 rounded-full border border-slate-700 text-emerald-400 font-bold z-20">
`;

content = content.replace(
  /<div className="h-48 bg-slate-900 relative overflow-hidden">[\s\S]*?<div className="absolute top-4 right-4 bg-slate-900\/80 backdrop-blur-sm px-3 py-1 rounded-full border border-slate-700 text-emerald-400 font-bold">/,
  courseCardImageHtml
);

fs.writeFileSync('src/components/Courses.tsx', content);
