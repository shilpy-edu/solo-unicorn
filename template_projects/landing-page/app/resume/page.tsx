// ============================================================
// DIGITAL RESUME - John Smith
// ============================================================

import {
  CheckIcon,
  LinkedInIcon,
  GitHubIcon,
  MailIcon,
  BriefcaseIcon,
  BeakerIcon,
  SparklesIcon,
  TrendingUpIcon,
} from "@/components/Icons";

export default function ResumePage() {
  return (
    <main className="min-h-screen bg-slate-50 dark:bg-slate-950 font-sans">
      {/* NAVIGATION */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-white/80 dark:bg-slate-900/80 backdrop-blur-md border-b border-slate-200 dark:border-slate-800">
        <div className="container mx-auto px-4 md:px-6 flex items-center justify-between h-16">
          <div className="flex items-center gap-2 cursor-pointer">
            <a href="/" className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-600 to-indigo-700 flex items-center justify-center text-white font-bold text-sm">
                JS
              </div>
              <span className="text-xl font-bold tracking-tight font-display text-slate-900 dark:text-white">
                John Smith
              </span>
            </a>
          </div>
          <div className="hidden md:flex items-center gap-8">
            <a href="/" className="text-sm font-medium text-slate-600 dark:text-slate-300 hover:text-blue-600 transition-colors">Home</a>
            <a href="#about" className="text-sm font-medium text-slate-600 dark:text-slate-300 hover:text-blue-600 transition-colors">About</a>
            <a href="#experience" className="text-sm font-medium text-slate-600 dark:text-slate-300 hover:text-blue-600 transition-colors">Experience</a>
            <a href="#skills" className="text-sm font-medium text-slate-600 dark:text-slate-300 hover:text-blue-600 transition-colors">Skills</a>
            <a href="#education" className="text-sm font-medium text-slate-600 dark:text-slate-300 hover:text-blue-600 transition-colors">Education</a>
            <a href="mailto:john@email.com" className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors">
              Contact Me
            </a>
          </div>
        </div>
      </nav>

      {/* HERO - Professional Summary */}
      <section className="relative pt-32 pb-16 md:pt-40 md:pb-24 overflow-hidden">
        <div className="absolute top-0 right-0 -z-10 w-[600px] h-[600px] bg-blue-100/50 dark:bg-blue-900/10 rounded-full blur-3xl opacity-70 translate-x-1/3 -translate-y-1/4"></div>

        <div className="container mx-auto px-4 md:px-6">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-bold font-display tracking-tight text-slate-900 dark:text-white mb-2">
              John Smith
            </h1>
            <p className="text-xl md:text-2xl text-blue-600 dark:text-blue-400 font-medium mb-6">
              AI Orchestration Architect
            </p>
            <p className="text-lg text-slate-600 dark:text-slate-400 leading-relaxed max-w-2xl mx-auto">
              Designing intelligent systems where AI agents collaborate to solve problems no single model can tackle alone.
            </p>
            <div className="flex justify-center gap-4 mt-8">
              <a href="#" className="flex items-center gap-2 text-sm text-slate-600 dark:text-slate-400 hover:text-blue-600 transition-colors">
                <LinkedInIcon className="w-5 h-5" />
                LinkedIn
              </a>
              <a href="#" className="flex items-center gap-2 text-sm text-slate-600 dark:text-slate-400 hover:text-blue-600 transition-colors">
                <GitHubIcon className="w-5 h-5" />
                GitHub
              </a>
              <a href="mailto:john@email.com" className="flex items-center gap-2 text-sm text-slate-600 dark:text-slate-400 hover:text-blue-600 transition-colors">
                <MailIcon className="w-5 h-5" />
                Email
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* WHO I AM */}
      <section id="about" className="py-16 bg-white dark:bg-slate-900">
        <div className="container mx-auto px-4 md:px-6">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-2xl md:text-3xl font-bold font-display text-slate-900 dark:text-white mb-8 flex items-center gap-3">
              <SparklesIcon className="w-7 h-7 text-blue-600" />
              Who I Am
            </h2>
            <div className="prose prose-slate dark:prose-invert max-w-none text-slate-600 dark:text-slate-400">
              <p>
                I'm John Smith — an engineer, systems thinker, and builder at heart. I grew up fascinated by how things connect and work together. That curiosity led me from computer engineering to distributed systems to where I am today: designing intelligent systems where AI agents collaborate to solve problems no single model can tackle alone.
              </p>
              <p>
                I hold an M.S. in Computer Science from Stanford and a B.S. in Computer Engineering from the University of Michigan. But the credentials matter less than the journey — nine years of building, breaking, and rebuilding systems taught me that the best architectures come from deeply understanding the people who use them.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* WHAT I DO */}
      <section className="py-16 bg-slate-50 dark:bg-slate-950">
        <div className="container mx-auto px-4 md:px-6">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-2xl md:text-3xl font-bold font-display text-slate-900 dark:text-white mb-8 flex items-center gap-3">
              <BriefcaseIcon className="w-7 h-7 text-blue-600" />
              What I Do
            </h2>
            <p className="text-lg text-slate-600 dark:text-slate-400 mb-8">
              I design and build AI orchestration systems — the invisible layer that coordinates multiple AI agents, language models, and data sources into something that actually works in the real world.
            </p>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="p-6 bg-white dark:bg-slate-800 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-700">
                <h3 className="font-bold text-slate-900 dark:text-white mb-3">Strategic Guidance</h3>
                <ul className="space-y-2 text-sm text-slate-600 dark:text-slate-400">
                  <li className="flex items-start gap-2">
                    <CheckIcon className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                    Task delegation: AI agents vs. human judgment
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckIcon className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                    Model routing: Right model at the right cost
                  </li>
                </ul>
              </div>
              <div className="p-6 bg-white dark:bg-slate-800 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-700">
                <h3 className="font-bold text-slate-900 dark:text-white mb-3">Technical Implementation</h3>
                <ul className="space-y-2 text-sm text-slate-600 dark:text-slate-400">
                  <li className="flex items-start gap-2">
                    <CheckIcon className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                    Reliable RAG at scale
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckIcon className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                    Production-grade orchestration systems
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* IMPACT */}
      <section id="experience" className="py-16 bg-white dark:bg-slate-900">
        <div className="container mx-auto px-4 md:px-6">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-2xl md:text-3xl font-bold font-display text-slate-900 dark:text-white mb-8 flex items-center gap-3">
              <TrendingUpIcon className="w-7 h-7 text-blue-600" />
              Impact
            </h2>
            <div className="space-y-8">
              <div className="relative pl-8 pb-8 border-l-2 border-blue-200 dark:border-blue-800">
                <div className="absolute -left-2 top-0 w-4 h-4 rounded-full bg-blue-600"></div>
                <h3 className="text-xl font-bold text-slate-900 dark:text-white">For the teams I work with</h3>
                <p className="text-slate-600 dark:text-slate-400">
                  I turn overwhelming AI complexity into clear, buildable architectures. I mentor engineers to think about *why* a system should exist before *how* to build it.
                </p>
              </div>
              <div className="relative pl-8 pb-8 border-l-2 border-blue-200 dark:border-blue-800">
                <div className="absolute -left-2 top-0 w-4 h-4 rounded-full bg-blue-600"></div>
                <h3 className="text-xl font-bold text-slate-900 dark:text-white">For the businesses I serve</h3>
                <p className="text-slate-600 dark:text-slate-400">
                  I help them stop experimenting with AI and start operating with it. My designs have saved thousands of hours in human review and hundreds of thousands in compute spend.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SKILLS */}
      <section id="skills" className="py-16 bg-slate-50 dark:bg-slate-950">
        <div className="container mx-auto px-4 md:px-6">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-2xl md:text-3xl font-bold font-display text-slate-900 dark:text-white mb-8 flex items-center gap-3">
              <BeakerIcon className="w-7 h-7 text-blue-600" />
              Core Expertise
            </h2>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="bg-white dark:bg-slate-800 rounded-2xl p-6 shadow-sm">
                <h3 className="font-semibold text-slate-900 dark:text-white mb-4">AI Orchestration</h3>
                <div className="flex flex-wrap gap-2">
                  {['Multi-Agent Systems', 'LLM Orchestration', 'Reliable RAG', 'Intelligent Routing'].map((skill) => (
                    <span key={skill} className="bg-blue-50 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 px-3 py-1.5 rounded-lg text-sm">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
              <div className="bg-white dark:bg-slate-800 rounded-2xl p-6 shadow-sm">
                <h3 className="font-semibold text-slate-900 dark:text-white mb-4">Distributed Systems</h3>
                <div className="flex flex-wrap gap-2">
                  {['System Architecture', 'Cloud Infrastructure', 'Scalability', 'Performance Tuning'].map((skill) => (
                    <span key={skill} className="bg-indigo-50 dark:bg-indigo-900/30 text-indigo-700 dark:text-indigo-300 px-3 py-1.5 rounded-lg text-sm">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* EDUCATION */}
      <section id="education" className="py-16 bg-white dark:bg-slate-900">
        <div className="container mx-auto px-4 md:px-6">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-2xl md:text-3xl font-bold font-display text-slate-900 dark:text-white mb-8 flex items-center gap-3">
              <CheckIcon className="w-7 h-7 text-blue-600" />
              Education
            </h2>
            <div className="space-y-6">
              <div className="bg-slate-50 dark:bg-slate-800 rounded-2xl p-6">
                <h3 className="text-lg font-bold text-slate-900 dark:text-white">M.S. in Computer Science</h3>
                <p className="text-blue-600 dark:text-blue-400">Stanford University</p>
              </div>
              <div className="bg-slate-50 dark:bg-slate-800 rounded-2xl p-6">
                <h3 className="text-lg font-bold text-slate-900 dark:text-white">B.S. in Computer Engineering</h3>
                <p className="text-blue-600 dark:text-blue-400">University of Michigan</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="py-8 bg-slate-100 dark:bg-slate-900 border-t border-slate-200 dark:border-slate-800">
        <div className="container mx-auto px-4 md:px-6 text-center text-sm text-slate-600 dark:text-slate-400">
          © {new Date().getFullYear()} John Smith. All rights reserved.
        </div>
      </footer>
    </main>
  );
}
