// Sandeep Panwar — HighTech Portfolio (React)
// Single-file React component (default export)
// Tailwind CSS assumed. To run:
// 1. Create a React app (Vite/CRA) with Tailwind configured.
// 2. Place this file as `src/App.jsx` (or modify imports if using TSX).
// 3. Install peer libs if desired: `npm i framer-motion lucide-react`

import React from 'react';
import { motion } from 'framer-motion';
import { Code, Award, Briefcase, Mail, Github, ExternalLink } from 'lucide-react';

export default function Portfolio() {
  const personal = {
    name: 'Sandeep Panwar',
    title: 'M.Tech CSE • Full‑Stack Developer',
    intro: `GATE 97 percentile (CSE) · B.Tech from Dev Bhoomi Uttarakhand University · pursuing M.Tech at NSUT Delhi. I build polished web apps — recent work: Mintra (e‑commerce), a Coding Platform and The Dataknight: DSA Combat.`,
    cgpa: 7.6,
    projects: [
      {title:'The Dataknight: DSA Combat', tech:'Java • Spring Boot • JavaFX', desc:'A gamified learning platform that teaches Data Structures & Algorithms through animated challenges and optimization puzzles.'},
      {title:'Mintra — E‑commerce UI', tech:'React • Tailwind • Node', desc:'A modern shop UI with product filters, cart flows and custom animations. Portfolio flagship.'},
      {title:'Coding Platform', tech:'React • WebSocket • Node', desc:'A real‑time code runner and problem platform supporting multi‑user challenges.'},
      {title:'Advanced Networking Modules', tech:'SDN • IoT • NS3', desc:'Academic project work covering Wireless Networks, MANETs, VANETs, SDN and network security simulations.'}
    ],
    achievements: [
      'GATE CSE — 97 Percentile',
      'Solved 250+ problems across LeetCode, GFG & other platforms',
      'Long GeeksforGeeks POTD streak & active contributor',
      'Participated in Navdhara (college fest)',
      'B.Tech (CGPA 7.6) — Dev Bhoomi Uttarakhand University',
      'Pursuing M.Tech — NSUT Delhi'
    ],
    contactEmail: 'sandeeppanwar7310@gmail.com',
    codingProfiles: [
      {name:'LeetCode', handle:'sandeeppanwar721', url:'https://leetcode.com/u/sandeeppanwar721/', solved:174, contestRating:1439},
      {name:'GeeksforGeeks', handle:'sandeeppa1ubz', url:'https://www.geeksforgeeks.org/user/sandeeppa1ubz/', solved:40, codingScore:131, potdStreak:1468}
    ]
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#071021] via-[#081226] to-[#08101b] text-slate-100 antialiased">
      <div className="max-w-6xl mx-auto px-6 py-12">
        <motion.header initial={{y:-20, opacity:0}} animate={{y:0, opacity:1}} transition={{duration:0.6}} className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-extrabold tracking-tight">{personal.name}</h1>
            <p className="text-sm text-slate-400 mt-1">{personal.title}</p>
          </div>
          <nav className="hidden md:flex gap-6 text-slate-300">
            <a href="#works" className="hover:text-white">Works</a>
            <a href="#about" className="hover:text-white">About</a>
            <a href="#coding" className="hover:text-white">Coding Profiles</a>
            <a href="#contact" className="hover:text-white">Contact</a>
            <a href="#resume" className="px-3 py-2 bg-gradient-to-r from-indigo-600 to-cyan-400 rounded-md text-black font-semibold">Resume</a>
          </nav>
        </motion.header>

        <main className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Hero */}
          <motion.section initial={{scale:0.98, opacity:0}} animate={{scale:1, opacity:1}} transition={{duration:0.6}} className="md:col-span-2 bg-gradient-to-br from-[#071226]/50 to-[#0b1220]/40 border border-slate-800 rounded-2xl p-8 shadow-2xl">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
              <div>
                <h2 className="text-3xl font-bold">Hi, I’m {personal.name} 👋</h2>
                <p className="mt-3 text-slate-300 max-w-2xl">{personal.intro}</p>

                <div className="mt-6 flex flex-wrap gap-3">
                  <span className="inline-flex items-center gap-2 bg-slate-800/50 px-3 py-2 rounded-lg text-sm"> <Award size={16} /> GATE 97% </span>
                  <span className="inline-flex items-center gap-2 bg-slate-800/50 px-3 py-2 rounded-lg text-sm"> <Code size={16} /> React • JS • C++ </span>
                  <span className="inline-flex items-center gap-2 bg-slate-800/50 px-3 py-2 rounded-lg text-sm"> <Briefcase size={16} /> Mintra • Coding Platform </span>
                </div>

                <div className="mt-8 flex gap-4">
                  <a href="#works" className="px-5 py-3 bg-gradient-to-r from-indigo-600 to-cyan-400 rounded-lg font-semibold text-black">View Work</a>
                  <a href={`mailto:${personal.contactEmail}`} className="px-5 py-3 border border-slate-700 rounded-lg text-slate-200">Contact Me</a>
                </div>
              </div>

              <div className="w-full md:w-56 flex-shrink-0">
                <div className="bg-gradient-to-tr from-[#111827] to-[#0b1220] border border-slate-800 rounded-xl p-4">
                  <div className="h-36 w-36 rounded-md bg-gradient-to-br from-indigo-700 to-cyan-500 flex items-center justify-center text-6xl font-extrabold">SP</div>
                  <div className="mt-4 text-sm text-slate-300">
                    <div><strong>CGPA:</strong> {personal.cgpa}</div>
                    <div className="mt-1"><strong>College:</strong> Dev Bhoomi Uttarakhand Univ.</div>
                    <div className="mt-1"><strong>M.Tech:</strong> NSUT Delhi (ongoing)</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Skill bars */}
            <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-4">
              <Skill name="HTML / CSS" level={92} />
              <Skill name="JavaScript / React" level={90} />
              <Skill name="TypeScript" level={78} />
              <Skill name="C++" level={75} />
            </div>

          </motion.section>

          {/* Side: Quick info */}
          <motion.aside initial={{x:20, opacity:0}} animate={{x:0, opacity:1}} transition={{duration:0.6}} className="bg-gradient-to-br from-[#021022]/40 to-[#041022]/30 border border-slate-800 rounded-2xl p-6">
            <h3 className="text-lg font-semibold">Snapshot</h3>
            <ul className="mt-4 space-y-3 text-sm text-slate-300">
              <li><strong>GATE:</strong> 97 Percentile (CSE)</li>
              <li><strong>B.Tech:</strong> Dev Bhoomi — CGPA 7.6</li>
              <li><strong>M.Tech:</strong> NSUT Delhi (pursuing)</li>
              <li><strong>Events:</strong> Navdhara participant</li>
            </ul>

            <div className="mt-6">
              <h4 className="text-sm font-medium text-slate-300">Quick Links</h4>
              <div className="mt-3 flex flex-col gap-2">
                <a className="px-3 py-2 rounded-md bg-slate-800/40 text-sm" href="#mintra">Mintra (Project)</a>
                <a className="px-3 py-2 rounded-md bg-slate-800/40 text-sm" href="#coding">Coding Platform</a>
                <a className="px-3 py-2 rounded-md bg-slate-800/40 text-sm" href="#contact">Hire Me</a>
              </div>
            </div>

            <div className="mt-6 text-sm text-slate-400">
              <strong>Want the code?</strong>
              <p className="mt-2">I can provide GitHub links and downloadable resume on request.</p>
            </div>
          </motion.aside>
        </main>

        {/* Works */}
        <section id="works" className="mt-12">
          <h3 className="text-2xl font-bold">Selected Projects</h3>
          <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-6">
            {personal.projects.map((p, i) => (
              <ProjectCard key={i} project={p} index={i} />
            ))}
          </div>
        </section>

        {/* Coding Profiles */}
        <section id="coding" className="mt-12">
          <h3 className="text-2xl font-bold">Coding Profiles & Achievements</h3>
          <p className="mt-2 text-slate-300">Active problem solver across platforms — quick links and stats below.</p>

          <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-6">
            {personal.codingProfiles.map((cp, i) => (
              <a key={i} href={cp.url} target="_blank" rel="noreferrer" className="p-6 rounded-2xl border border-slate-800 bg-gradient-to-br from-[#041022]/30 to-[#02121a]/20 hover:scale-[1.01] transition-transform">
                <div className="flex items-start justify-between">
                  <div>
                    <h4 className="text-lg font-semibold">{cp.name}</h4>
                    <p className="mt-2 text-slate-300 text-sm">Handle: <span className="text-cyan-300">{cp.handle}</span></p>
                    <div className="mt-3 text-sm text-slate-300">
                      <div>Problems solved: <strong className="text-white">{cp.solved ?? '—'}</strong></div>
                      {cp.contestRating && <div>Contest Rating: <strong>{cp.contestRating}</strong></div>}
                      {cp.codingScore && <div>GFG Score: <strong>{cp.codingScore}</strong></div>}
                      {cp.potdStreak && <div>GFG POTD streak: <strong>{cp.potdStreak} days</strong></div>}
                    </div>
                  </div>
                  <div className="flex flex-col items-end gap-2 text-sm text-slate-400">
                    <div className="inline-flex items-center gap-2"><Github size={14} /> <ExternalLink size={14} /></div>
                    <div className="text-xs">Open profile</div>
                  </div>
                </div>
              </a>
            ))}
          </div>
        </section>

        {/* About & Achievements */}
        <section id="about" className="mt-12 grid md:grid-cols-3 gap-6">
          <div className="md:col-span-2 bg-gradient-to-br from-[#071226]/40 to-[#041122]/30 p-6 rounded-2xl border border-slate-800">
            <h3 className="text-xl font-semibold">About Me</h3>
            <p className="mt-4 text-slate-300">I build thoughtful user experiences and robust engineering backends. I enjoy converting complex algorithms into clean, maintainable code — which is why I love building coding platforms and optimized web products. My academic focus on algorithms (GATE performance) and practical projects put me at the intersection of research and product engineering.</p>

            <div className="mt-6">
              <h4 className="font-medium text-slate-200">Achievements</h4>
              <ul className="mt-3 space-y-2 text-slate-300">
                {personal.achievements.map((a, i)=>(<li key={i}>• {a}</li>))}
              </ul>
            </div>
          </div>

          <div className="p-6 rounded-2xl border border-slate-800 bg-gradient-to-br from-[#021022]/30 to-[#011019]/20">
            <h4 className="font-semibold">Contact</h4>
            <p className="mt-3 text-slate-300">Email: <a className="text-cyan-300" href={`mailto:${personal.contactEmail}`}>{personal.contactEmail}</a></p>
            <div className="mt-4">
              <a href={`mailto:${personal.contactEmail}`} className="inline-flex items-center gap-2 px-4 py-2 rounded-md bg-gradient-to-r from-indigo-600 to-cyan-400 text-black font-semibold"><Mail size={16} /> Email Me</a>
            </div>
          </div>
        </section>

        <footer className="mt-12 text-center text-sm text-slate-500">© {new Date().getFullYear()} {personal.name} — Built with React • Tailwind</footer>
      </div>
    </div>
  );
}

function Skill({name, level}){
  return (
    <div className="p-4 rounded-xl bg-gradient-to-br from-[#021022]/30 to-[#031226]/20 border border-slate-800">
      <div className="flex justify-between items-center">
        <div className="text-sm font-medium">{name}</div>
        <div className="text-xs text-slate-400">{level}%</div>
      </div>
      <div className="mt-3 h-3 bg-slate-900 rounded-full overflow-hidden">
        <div className="h-3 rounded-full" style={{width:`${level}%`, background: 'linear-gradient(90deg,#7c3aed,#06b6d4)'}}></div>
      </div>
    </div>
  );
}

function ProjectCard({project, index}){
  return (
    <motion.article initial={{y:20, opacity:0}} animate={{y:0, opacity:1}} transition={{delay: index*0.08}} className="p-6 rounded-2xl border border-slate-800 bg-gradient-to-br from-[#041022]/30 to-[#02121a]/20">
      <div className="flex items-start justify-between">
        <div>
          <h4 className="text-lg font-semibold">{project.title}</h4>
          <p className="mt-2 text-slate-300 text-sm">{project.desc}</p>
        </div>
        <div className="text-sm text-slate-400">{project.tech}</div>
      </div>

      <div className="mt-4 flex gap-3">
        <a className="px-3 py-2 rounded-md bg-slate-800/40 text-sm">Live</a>
        <a className="px-3 py-2 rounded-md bg-slate-800/40 text-sm">Code</a>
      </div>
    </motion.article>
  );
}
