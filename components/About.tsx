"use client";

import Image from "next/image";

export default function About() {
  return (
    <section
      className="py-20 px-6 max-w-6xl mx-auto border-t border-slate-100 dark:border-slate-900"
      id="about"
    >
      {/* Section Title */}
      <div className="space-y-2 mb-12 text-center md:text-left">
        <h2 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white">
          About Me
        </h2>
        <p className="text-slate-500 dark:text-slate-400 max-w-xl">
          An aspiring full-stack developer focused on building practical web
          solutions and mastering modern frameworks.
        </p>
      </div>

      {/* Main Feature Grid Layout */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-stretch">
        {/* Left Grid Card: Profile Portrait */}
        <div className="md:col-span-4 flex flex-col justify-between overflow-hidden rounded-3xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 min-h-80 relative group shadow-sm">
          <Image
            src="/image/avatar.jpg"
            alt="Professional Portrait"
            fill
            sizes="(max-w-768px) 100vw, 33vw"
            className="object-cover transition-transform duration-700 ease-out group-hover:scale-105 filter contrast-[1.02] brightness-100 dark:brightness-90"
            priority
          />
          <div className="absolute inset-0 bg-linear-to-t from-slate-950/40 via-transparent to-transparent pointer-events-none" />
        </div>

        {/* Right Grid Card: Junior Bio & Growth Narrative */}
        <div className="md:col-span-8 flex flex-col justify-between p-6 sm:p-8 rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950/40 shadow-sm">
          <div className="space-y-6">
            <h3 className="text-xl font-bold text-slate-900 dark:text-white">
              Passionate Developer Ready to Learn and Build
            </h3>
            <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
              I am a junior full-stack developer driven by turning ideas into
              functional, real-world web applications. My journey started with
              mastering foundational web tech, and it has evolved into building
              modular platforms using Laravel and React.js.
            </p>
            <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
              I have hands-on experience implementing responsive client
              interfaces with Bootstrap and Tailwind, managing application
              logic, and configuring local software setups inside a Linux
              terminal. I love solving core engineering bugs, writing clean
              documentation, and learning advanced architectures from
              experienced teams.
            </p>
          </div>

          {/* Quick Highlight Metrics Row */}
          <div className="grid grid-cols-2 gap-4 pt-6 mt-6 border-t border-slate-100 dark:border-slate-900">
            <div>
              <span className="block text-2xl font-bold text-blue-600 dark:text-blue-400">
                Fast Learner
              </span>
              <span className="text-xs text-slate-400 uppercase tracking-wider font-medium">
                Adapting to New Stacks
              </span>
            </div>
            <div>
              <span className="block text-2xl font-bold text-blue-600 dark:text-blue-400">
                Active Builder
              </span>
              <span className="text-xs text-slate-400 uppercase tracking-wider font-medium">
                Hands-on Code Experience
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
