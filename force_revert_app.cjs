const fs = require('fs');
let content = fs.readFileSync('src/App.tsx', 'utf8');

const returnIndex = content.indexOf('  return (');
if (returnIndex !== -1) {
  content = content.substring(0, returnIndex);
}

const oldRender = `  return (
    <div
      className="min-h-screen bg-transparent text-slate-300 font-sans selection:bg-bento-accent selection:text-slate-950 transition-colors duration-500 relative"
      style={activeStyle}
    >
      <BackgroundSlider />
      {wipeKey > 0 && animationsEnabled && (
        <motion.div
          key={wipeKey}
          initial={{ scaleX: 0, originX: 0 }}
          animate={{ scaleX: [0, 1, 1, 0], originX: [0, 0, 1, 1] }}
          transition={{
            duration: 1.2,
            times: [0, 0.4, 0.6, 1],
            ease: "easeInOut",
          }}
          className="fixed inset-0 z-[9999] pointer-events-none bg-slate-950 border-x border-bento-accent flex items-center justify-center shadow-2xl"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: [0, 1, 1, 0] }}
            transition={{ duration: 1.2, times: [0, 0.3, 0.7, 1] }}
            className="text-2xl md:text-5xl font-display font-bold text-white tracking-widest uppercase text-center px-4"
          >
            {currentTrack === "all"
              ? "Unified Perspective"
              : currentTrack === "academic"
                ? "Academic Context"
                : "Automotive Context"}
          </motion.div>
        </motion.div>
      )}
      {!animationsEnabled && wipeKey > 0 && (
        <div className="hidden">
          {/* Immediate switch fallback is handled by displayTrack timeout but faster in this case? Actually we can just keep timeout same or reduce it */}
        </div>
      )}
      <MotionConfig reducedMotion={animationsEnabled ? "never" : "always"}>
        {/* Sticky Header Navigation */}
        <Header
          currentTrack={currentTrack}
          setTrack={handleTrackChange}
          activeTheme={activeTheme}
          setTheme={setTheme}
          animationsEnabled={animationsEnabled}
          setAnimationsEnabled={setAnimationsEnabled}
          searchQuery={searchQuery}
          setSearchQuery={setSearchQuery}
        />
        {/* Main Portfolio Sections */}
        <main className="relative">
          {/* Dynamic Track Status Indicator on Sidebar (Desktop only) */}
          <div className="hidden xl:flex fixed left-6 top-1/2 -translate-y-1/2 flex-col items-center space-y-4 bg-slate-900/90 border border-slate-800 p-3 rounded-full shadow-2xl z-40 backdrop-blur-md">
            <button
              onClick={() => handleTrackChange("all")}
              title="Unified Perspective"
              className={\`h-9 w-9 rounded-full flex items-center justify-center transition-all \${
                currentTrack === "all"
                  ? "bg-bento-accent text-slate-950 shadow-lg shadow-bento-accent/20 font-bold"
                  : "text-slate-400 hover:text-white hover:bg-slate-800"
              }\`}
            >
              <Layers className="h-4 w-4" />
            </button>
            <div className="h-px w-6 bg-slate-800" />
            <button
              onClick={() => handleTrackChange("academic")}
              title="Academic Pedagogy Only"
              className={\`h-9 w-9 rounded-full flex items-center justify-center transition-all \${
                currentTrack === "academic"
                  ? "bg-blue-500 text-white shadow-lg shadow-blue-500/20 font-bold"
                  : "text-slate-400 hover:text-white hover:bg-slate-800"
              }\`}
            >
              <BookOpen className="h-4 w-4" />
            </button>
            <div className="h-px w-6 bg-slate-800" />
            <button
              onClick={() => handleTrackChange("automotive")}
              title="Automotive Workshop Only"
              className={\`h-9 w-9 rounded-full flex items-center justify-center transition-all \${
                currentTrack === "automotive"
                  ? "bg-orange-500 text-white shadow-lg shadow-orange-500/20 font-bold"
                  : "text-slate-400 hover:text-white hover:bg-slate-800"
              }\`}
            >
              <Wrench className="h-4 w-4" />
            </button>
          </div>
          {/* Hero Banner Section */}
          <Hero currentTrack={displayTrack} setTrack={handleTrackChange} />
          <MorphDivider />
          {/* Experiences & Timeline Grid */}
          <Experience currentTrack={displayTrack} searchQuery={searchQuery} />
          <MorphDivider />
          {/* Industrial & Consulting Services */}
          <IndustrialServices />
          <MorphDivider />
          {/* Competencies & Skill gauges */}
          <Skills currentTrack={displayTrack} />
          <MorphDivider />
          {/* Interactive Lesson Planner & OBD Fault Sim Laboratory */}
          <InteractiveLab />
          <MorphDivider />
          {/* Mercedes-Benz Deep Dive */}
          <MercedesSystems />
          <MorphDivider />
          {/* Teaching Philosophy, Statements & Courses taught */}
          <TeachingStatement />
          <DeliveredCourses />
          <MorphDivider />
          {/* Pedagogy Innovations (Interactive Syllabus, Philosophy Video, Pivot Log, Dashboards) */}
          <TeachingInnovations />
          <MorphDivider />
          {/* Evidence of Impact & Future Skills */}
          <TeachingImpact />
          <MorphDivider />
          {/* Industry Pipeline */}
          <IndustryPipeline />
          <MorphDivider />
          {/* Interactive Simulator */}
          <DiagnosticSimulator />
          <MorphDivider />
          {/* Structured Projects Grid */}
          <Projects currentTrack={displayTrack} searchQuery={searchQuery} />
          <MorphDivider />
          {/* Competitions */}
          <Competitions />
          <MorphDivider />
          {/* Technical Courseware & Training Programs developed by Ahmed */}
          <Courses />
          <MorphDivider />
          {/* Academic Courses Taught */}
          <TaughtCourses />
          <MorphDivider />
          {/* LMS Integration Guide for LTI setups */}
          <LMSIntegrationGuide />
          <MorphDivider />
          {/* Photo Gallery & Applied Research Media */}
          <MediaGallery />
          <MorphDivider />
          {/* Certificates Showcase Gallery */}
          <Certificates />
          <MorphDivider />
          {/* Recommendations Section */}
          <Recommendations />
          <MorphDivider />
          {/* Social Media Embeds */}
          <SocialFeeds />
          <MorphDivider />
          {/* Contact Form & Simulated Submission log */}
          <Contact />
        </main>
        {/* Structured Minimalist Footer */}
        <footer className="border-t border-slate-900 bg-slate-950/50 py-12 mt-12">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-6">
            <div className="flex items-center space-x-2">
              <div className="h-8 w-8 rounded bg-emerald-500 text-slate-950 flex items-center justify-center font-display font-bold text-sm">
                AS
              </div>
              <div>
                <span className="font-display font-bold text-sm text-white block leading-tight">
                  Ahmed Samir Elhussieny
                </span>
                <span className="text-[10px] font-mono text-slate-500 block tracking-widest uppercase">
                  Lecturer Assistant & Auto Instructor
                </span>
              </div>
            </div>
            <div className="text-center sm:text-right">
              <p className="text-xs text-slate-400 font-sans">
                &copy; {new Date().getFullYear()} Ahmed Samir Elhussieny. All
                rights reserved.
              </p>
              <p className="text-[10px] font-mono text-slate-500 mt-1">
                Engineered with Educational Integrity & Mechanical Safety
              </p>
            </div>
          </div>
        </footer>
        <ThemeSwitcher />
        <AudioAmbient />
        <Chatbot />
        <QuickNav />
      </MotionConfig>
    </div>
  );
}
`;

content += oldRender;
fs.writeFileSync('src/App.tsx', content);
