"use client";

import { motion } from "framer-motion";
import { Check, UserX, FileSpreadsheet, RefreshCw } from "lucide-react";

export function FeatureSection() {
  return (
    <section className="py-32 bg-[#0B0E14] relative border-t border-white/5 overflow-hidden" id="features">
      <div className="container mx-auto px-4 md:px-6 space-y-32">
        
        {/* CHAPTER 1: THE ENGINEER EXPERIENCE (Zero-Friction) */}
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <div className="mb-6 inline-flex items-center rounded-full border border-blue-500/20 bg-blue-500/10 px-3 py-1 text-xs font-medium text-blue-400">
              <span className="mr-2 h-1.5 w-1.5 rounded-full bg-blue-400"></span>
              Engineer-First Design
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
              Give your Engineers <br/>
              <span className="text-blue-500">their flow state back.</span>
            </h2>
            <p className="text-lg text-zinc-400 mb-8 leading-relaxed">
              Your team shouldn't have to be "Hiring Managers". We removed the login, the dashboard, and the friction. They interact with IntervuAI entirely through their calendar and email.
            </p>
            <ul className="space-y-4">
              <ListItem text="Zero Login required (Magic Link access)" />
              <ListItem text="One-click 'Reassign' if they get busy" />
              <ListItem text="Silent Swaps (Auto-fill slots from the pool)" />
            </ul>
          </motion.div>
          
          {/* Visual: The "Headless" Email View */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="relative h-[400px] rounded-2xl bg-gradient-to-br from-white/5 to-white/0 border border-white/10 p-8 overflow-hidden flex items-center justify-center"
          >
             <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] h-[300px] bg-blue-500/20 rounded-full blur-[80px]"></div>
             
             {/* Mock Email Interface */}
             <div className="w-full max-w-sm bg-[#1A1D24] border border-white/10 rounded-xl p-6 shadow-2xl">
               <div className="flex justify-between items-center mb-4 border-b border-white/5 pb-4">
                 <div className="flex items-center gap-3">
                    <div className="h-8 w-8 rounded-full bg-blue-500 flex items-center justify-center text-white font-bold text-xs">IV</div>
                    <div>
                        <div className="text-sm text-white font-medium">New Interview Request</div>
                        <div className="text-xs text-zinc-500">via IntervuAI</div>
                    </div>
                 </div>
                 <div className="text-xs text-zinc-600">Just now</div>
               </div>
               <div className="space-y-2 mb-6">
                 <div className="h-2 w-full bg-white/5 rounded"></div>
                 <div className="h-2 w-3/4 bg-white/5 rounded"></div>
               </div>
               <div className="grid grid-cols-2 gap-3">
                  <button className="h-9 rounded bg-green-600/20 text-green-400 border border-green-600/50 text-xs font-medium">Accept</button>
                  <button className="h-9 rounded bg-red-600/20 text-red-400 border border-red-600/50 text-xs font-medium">Reassign Me</button>
               </div>
             </div>
          </motion.div>
        </div>

        {/* CHAPTER 2: THE ATS REPLACEMENT (Screening & Bulk) */}
        <div className="grid md:grid-cols-2 gap-12 items-center md:flex-row-reverse">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="order-2 md:order-1 relative h-[400px] rounded-2xl bg-gradient-to-bl from-white/5 to-white/0 border border-white/10 p-8 flex items-center justify-center"
          >
             <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] h-[300px] bg-purple-500/20 rounded-full blur-[80px]"></div>
             
             {/* Abstract Ranking Visual */}
             <div className="w-full max-w-sm bg-[#1A1D24]/80 border border-white/10 rounded-xl p-6 shadow-2xl backdrop-blur-sm">
               <div className="flex items-center justify-between mb-4">
                 <span className="text-xs font-mono text-zinc-500">BULK_IMPORT.CSV</span>
                 <span className="text-xs font-bold text-green-400">Done</span>
               </div>
               <div className="space-y-3">
                 {[98, 92, 45, 12].map((score, i) => (
                   <div key={i} className="flex items-center gap-3 p-2 rounded bg-white/5 border border-white/5">
                     <div className={`h-6 w-8 rounded flex items-center justify-center text-xs font-bold ${score > 80 ? 'bg-green-500/20 text-green-400' : 'bg-red-500/20 text-red-400'}`}>
                       {score}
                     </div>
                     <div className="h-2 w-24 bg-white/10 rounded"></div>
                     <div className="ml-auto h-2 w-8 bg-white/5 rounded"></div>
                   </div>
                 ))}
               </div>
             </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="order-1 md:order-2"
          >
            <div className="mb-6 inline-flex items-center rounded-full border border-purple-500/20 bg-purple-500/10 px-3 py-1 text-xs font-medium text-purple-400">
              <span className="mr-2 h-1.5 w-1.5 rounded-full bg-purple-400"></span>
              Built-in ATS
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
              Stop paying for <br/>
              <span className="text-purple-500">separate screening tools</span>.
            </h2>
            <p className="text-lg text-zinc-400 mb-8 leading-relaxed">
              Why use an external ATS just to screen? IntervuAI handles the entire funnel. Import 100 candidates via CSV, let AI score them, and schedule the top 10% automatically.
            </p>
            <ul className="space-y-4">
              <ListItem text="Bulk Candidate Import (Agency Friendly)" />
              <ListItem text="AI Resume Screening included" />
              <ListItem text="One tool: From Application to Offer" />
            </ul>
          </motion.div>
        </div>

        {/* CHAPTER 3: THE OPERATIONAL EFFICIENCY (Ops Reduction) */}
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <div className="mb-6 inline-flex items-center rounded-full border border-green-500/20 bg-green-500/10 px-3 py-1 text-xs font-medium text-green-400">
              <span className="mr-2 h-1.5 w-1.5 rounded-full bg-green-400"></span>
              Operational Velocity
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
              Reduce your Recruiting Ops <br/>
              <span className="text-green-500">headcount requirements</span>.
            </h2>
            <p className="text-lg text-zinc-400 mb-8 leading-relaxed">
              Manual scheduling requires an army of coordinators. IntervuAI automates the logistics—cancellations, reschedules, and feedback collection—so one person can manage 10x the volume.
            </p>
            <ul className="space-y-4">
              <ListItem text="Automated Rescheduling & Cancellations" />
              <ListItem text="No manual 'Calendar Tetris'" />
              <ListItem text="Reduce Time-to-Hire by 40%" />
            </ul>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="relative h-[400px] rounded-2xl bg-gradient-to-br from-white/5 to-white/0 border border-white/10 p-8 flex items-center justify-center"
          >
             <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] h-[300px] bg-green-500/20 rounded-full blur-[80px]"></div>
             
             {/* Abstract Ops Visual */}
             <div className="grid grid-cols-2 gap-4 w-full max-w-sm">
                <div className="bg-[#1A1D24] p-4 rounded-xl border border-white/10 flex flex-col items-center text-center">
                  <UserX className="h-6 w-6 text-zinc-500 mb-2" />
                  <div className="text-2xl font-bold text-white">-2</div>
                  <div className="text-xs text-zinc-500 uppercase tracking-widest">Coordinators Needed</div>
                </div>
                <div className="bg-[#1A1D24] p-4 rounded-xl border border-white/10 flex flex-col items-center text-center">
                  <RefreshCw className="h-6 w-6 text-green-400 mb-2" />
                  <div className="text-2xl font-bold text-white">Auto</div>
                  <div className="text-xs text-zinc-500 uppercase tracking-widest">Rescheduling</div>
                </div>
                <div className="col-span-2 bg-[#1A1D24] p-4 rounded-xl border border-white/10 flex items-center justify-between">
                   <div className="flex items-center gap-3">
                     <FileSpreadsheet className="h-5 w-5 text-blue-400" />
                     <span className="text-sm text-zinc-300">Spreadsheets</span>
                   </div>
                   <span className="text-xs font-bold text-red-500">ELIMINATED</span>
                </div>
             </div>
          </motion.div>
        </div>

      </div>
    </section>
  );
}

function ListItem({ text }: { text: string }) {
  return (
    <div className="flex items-center gap-3">
      <div className="flex-shrink-0 h-5 w-5 rounded-full bg-white/10 flex items-center justify-center border border-white/10">
        <Check className="h-3 w-3 text-white" />
      </div>
      <span className="text-zinc-300">{text}</span>
    </div>
  );
}