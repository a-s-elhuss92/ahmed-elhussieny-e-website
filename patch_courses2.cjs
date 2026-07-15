const fs = require('fs');
let content = fs.readFileSync('src/components/Courses.tsx', 'utf8');

// Allow any user to add course
content = content.replace(
  '{isAdmin && (\\s*<button\\s*onClick=\\{\\(\\) => \\{\\s*setEditingCourse\\(\\{ title: \'\', description: \'\', price: 0, imageUrl: \'\', videoUrl: \'\' \\}\\);\\s*setIsEditing\\(true\\);\\s*\\}\\}\\s*className="flex items-center gap-2 bg-emerald-600 hover:bg-emerald-500 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors"\\s*>\\s*<Plus className="w-4 h-4" />\\s*\\{isRtl \\? "إضافة كورس" : "Add Course"\\}\\s*</button>\\s*)\\}',
  `{user && (
                  <button 
                    onClick={() => {
                      setEditingCourse({ title: '', description: '', price: 0, imageUrl: '', videoUrl: '' });
                      setIsEditing(true);
                    }}
                    className="flex items-center gap-2 bg-emerald-600 hover:bg-emerald-500 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors"
                  >
                    <Plus className="w-4 h-4" />
                    {isRtl ? "إضافة كورس" : "Add Course"}
                  </button>
                )}`
);

content = content.replace(
  '{isEditing && editingCourse && isAdmin && (',
  '{isEditing && editingCourse && user && ('
);

// We need a better way to replace. Let's just rewrite the entire file as it's easier to make sure the toggle and conditions are correct.
