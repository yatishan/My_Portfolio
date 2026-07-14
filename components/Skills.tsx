"use client";

interface SkillItem {
  name: string;
  level: string;    // e.g., "Advanced", "Intermediate"
  percentage: string; // Tailwind width class format like "w-[90%]"
}

interface SkillCategory {
  title: string;
  items: SkillItem[];
}

export default function Skills() {
  const skillCategories: SkillCategory[] = [
    {
      title: "Frontend & Design",
      items: [
        { name: "Html & Css", level: "Expert", percentage: "w-[95%]" },
        { name: "React & Next.js", level: "Advanced", percentage: "w-[80%]" },
        { name: "TypeScript", level: "Intermediate", percentage: "w-[60%]" },
        { name: "Tailwind CSS & Bootstrap", level: "Expert", percentage: "w-[95%]" },
        { name: "Figma", level: "Intermediate", percentage: "w-[60%]" },
      ],
    },
    {
      title: "Backend & Systems",
      items: [
        { name: "Laravel & PHP", level: "Advanced", percentage: "w-[88%]" },
        { name: "Node.js & Express.js", level: "Intermediate", percentage: "w-[75%]" },
         { name: "Rest Api & Postman", level: "Intermediate", percentage: "w-[75%]" },
        { name: "Linux SysAdmin & Docker", level: "Intermediate", percentage: "w-[50%]" },
        { name: "Git & GitHub", level: "Advanced", percentage: "w-[85%]" },
      ],
    },
  ];

  return (
    <section className="py-20 px-6 max-w-6xl mx-auto border-t border-slate-100 dark:border-slate-900" id="skill">
      {/* Section Header */}
      <div className="space-y-2 mb-12">
        <h2 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white">
          Technical Expertise
        </h2>
        <p className="text-slate-500 dark:text-slate-400 max-w-xl">
          A breakdown of my engineering capabilities, toolsets, and proficiency levels across the stack.
        </p>
      </div>

      {/* Grid Layout Container */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {skillCategories.map((category, idx) => (
          <div 
            key={idx}
            className="p-6 sm:p-8 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950/40 shadow-sm space-y-6"
          >
            <h3 className="text-lg font-bold text-slate-900 dark:text-white border-b border-slate-100 dark:border-slate-900 pb-3">
              {category.title}
            </h3>

            <div className="space-y-5">
              {category.items.map((skill, skillIdx) => (
                <div key={skillIdx} className="space-y-2 ">
                  {/* Skill Label Meta Info */}
                  <div className="flex justify-between text-sm">
                    <span className="font-semibold text-slate-700 dark:text-slate-300">
                      {skill.name}
                    </span>
                    <span className="text-xs font-medium text-slate-400 dark:text-slate-500 uppercase tracking-wider">
                      {skill.level}
                    </span>
                  </div>

                  {/* Meter Track Outer Bar */}
                  <div className="h-2.5 w-full bg-slate-100 dark:bg-slate-900 rounded-full overflow-hidden">
                    {/* Filling Progress Indicator Inner Bar */}
                    <div 
                      className={`h-full bg-blue-600 dark:bg-linear-to-br from-indigo-950 via-purple-700 to-blue-900 rounded-full transition-all duration-1000 ease-out ${skill.percentage}`}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}