export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="w-full border-t border-slate-100 dark:border-slate-900 bg-white dark:bg-slate-950 transition-colors duration-300">
      <div className="max-w-6xl mx-auto px-6 py-8 flex flex-col sm:flex-row items-center justify-between gap-4">
        
        {/* Left Side: Copyright branding */}
        <p className="text-sm text-slate-500 dark:text-slate-400 text-center sm:text-left">
          &copy; {currentYear} Portfolio. Built with Next.js & Tailwind.
        </p>

        {/* Right Side: Quick Social Anchors */}
        <div className="flex items-center gap-6">
          <a
            href="https://github.com/yatishan"
            target="_blank"
            rel="noreferrer"
            className="text-sm text-slate-500 dark:text-slate-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
          >
            GitHub
          </a>
          <a
            href="https://linkedin.com"
            target="_blank"
            rel="noreferrer"
            className="text-sm text-slate-500 dark:text-slate-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
          >
            LinkedIn
          </a>
          <a
            href="#home"
            className="text-sm text-slate-500 dark:text-slate-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
          >
            Back to Top ↑
          </a>
        </div>

      </div>
    </footer>
  );
}