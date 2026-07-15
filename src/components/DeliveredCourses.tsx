import React from 'react';

interface Course {
  code: string;
  title: string;
  description: string;
}

export const DeliveredCourses: React.FC = () => {
  // Sample course data structure
  const courses: Course[] = [
    { code: 'EE238', title: 'Electrical Engineering Fundamentals', description: 'Introduction to feedback control...' },
    { code: 'ME252', title: 'Mechanical Engineering Drawing', description: 'Teaching principles of technical design in AutoCAD...' },
  ];

  return (
    <section className="px-4 py-12 max-w-7xl mx-auto">
      <h2 className="text-2xl md:text-4xl font-bold mb-8 text-slate-100">
        Delivered Undergraduate Courses
      </h2>
      
      {/* Responsive Grid Matrix */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {courses.map((course) => (
          <div 
            key={course.code} 
            className="flex flex-col justify-between p-6 rounded-xl border border-slate-800 bg-slate-900/50 backdrop-blur-sm hover:border-blue-500/50 transition-all duration-300 group"
          >
            <div>
              {/* Refined Pill Badge instead of raw italics */}
              <div className="flex items-center mb-3">
                <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold bg-blue-500/10 text-blue-400 border border-blue-500/20 shadow-sm uppercase tracking-wider">
                  {course.code}
                </span>
              </div>
              
              {/* Dynamic Font Sizing for Headers */}
              <h3 className="text-xl font-bold text-slate-200 group-hover:text-white transition-colors mb-3">
                {course.title}
              </h3>
              
              <p className="text-sm leading-relaxed text-slate-400 line-clamp-4">
                {course.description}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};
