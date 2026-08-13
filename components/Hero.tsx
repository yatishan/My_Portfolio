export default function Hero() {
  return (
    <section
      className="min-h-[calc(100vh-4rem)] flex items-center justify-center px-6 max-w-6xl mx-auto animate-fade-in-slide"
      id="home"
    >
      <div className="flex flex-col items-start gap-6 max-w-3xl">
        {/* Small Intro Tag */}
        <span className="px-3 py-1 text-sm font-medium rounded-full bg-blue-50 text-blue-600 dark:bg-blue-950/50 dark:text-blue-400 border border-blue-100 dark:border-blue-900/50">
          Available for junior developer roles
        </span>

        {/* Main Catchy Heading */}
        <h1 className="text-4xl sm:text-6xl font-bold tracking-tight text-slate-900 dark:text-white leading-tight opacity-0 animate-hero-in">
          Building dynamic, responsive{" "}
          <span className="text-blue-600 dark:text-blue-400">
            full-stack applications
          </span>
        </h1>

        {/* Short Bio Paragraph tailored for a Junior dev */}
        <p className="text-lg sm:text-xl text-slate-600 dark:text-slate-400 max-w-2xl leading-relaxed opacity-0 animate-hero-in">
         Hi, I'm an aspiring Web Developer specializing in crafting clean, dynamic user experiences using Laravel and React.js. Passionate about building robust backend architectures, writing maintainable code, and learning advanced development workflows alongside engineering teams.
        </p>

        {/* Action Buttons with Micro-Animations */}
        <div className="flex flex-wrap gap-4 mt-4 w-full sm:w-auto opacity-0 animate-hero-in">
          <a
            href="#projects"
            className="w-full sm:w-auto text-center px-6 py-3 rounded-xl bg-slate-900 text-white dark:bg-white dark:text-slate-950 font-medium hover:bg-slate-800 dark:hover:bg-slate-100 transform hover:-translate-y-0.5 active:scale-95 transition-all duration-200 shadow-sm hover:shadow"
          >
            View My Work
          </a>
          <a
            href="/resume.pdf" 
            download="Yati_Resume.pdf" 
            className="w-full sm:w-auto text-center px-6 py-3 rounded-xl bg-blue-500 dark:bg-linear-to-br from-indigo-950 via-purple-700 to-blue-900 text-white hover:bg-blue-700 font-medium transform hover:-translate-y-0.5 active:scale-95 transition-all duration-200 shadow-sm"
          >
            Download CV
          </a>
          <a
            href="#contact"
            className="w-full sm:w-auto text-center px-6 py-3 rounded-xl border border-slate-200 dark:border-slate-800 font-medium hover:bg-slate-50 dark:hover:bg-slate-900/50 transform hover:-translate-y-0.5 active:scale-95 transition-all duration-200 text-slate-700 dark:text-slate-300"
          >
            Contact Me
          </a>
        </div>
      </div>
    </section>
  );
}