import React, { useState, useEffect, useMemo } from 'react';
import { motion } from 'motion/react';
import { Terminal, Zap, Shield, Microchip, Activity, Code2, Server } from 'lucide-react';
import { AreaChart, Area, ResponsiveContainer, XAxis, YAxis, Tooltip, CartesianGrid } from 'recharts';

// --- Hacker / Coder Utility Components ---

const TypewriterText = ({ 
  text, 
  delay = 0, 
  speed = 0.02, 
  className = "", 
  as: Component = "span",
  showCursor = false 
}: { 
  text: string, 
  delay?: number, 
  speed?: number, 
  className?: string,
  as?: any,
  showCursor?: boolean
}) => {
  const characters = Array.from(text);
  
  return (
    <Component className={`inline-block ${className}`}>
      <motion.span
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-50px" }}
        variants={{
          visible: { transition: { staggerChildren: speed, delayChildren: delay } },
          hidden: {},
        }}
      >
        {characters.map((char, i) => (
          <motion.span
            key={i}
            variants={{
              hidden: { opacity: 0, display: 'none' },
              visible: { opacity: 1, display: 'inline' }
            }}
          >
            {char}
          </motion.span>
        ))}
      </motion.span>
      {showCursor && (
        <motion.span
          initial={{ opacity: 0 }}
          animate={{ opacity: [1, 0, 1] }}
          transition={{ repeat: Infinity, duration: 0.8 }}
          className="inline-block w-2 md:w-3 h-5 md:h-8 bg-violet-accent ml-1 translate-y-1 md:translate-y-2 glow-border"
        />
      )}
    </Component>
  );
};

const TerminalWindow = ({ children, title = "bash", delay = 0 }: { children: React.ReactNode, title?: string, delay?: number }) => {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95, y: 20 }}
      whileInView={{ opacity: 1, scale: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.5, delay }}
      className="glass-card rounded-lg overflow-hidden flex flex-col h-full glow-border"
    >
      {/* Terminal Header */}
      <div className="bg-black/80 px-4 py-2 border-b border-violet-accent/20 flex items-center gap-2 relative">
        <div className="flex gap-1.5">
          <div className="w-3 h-3 rounded-full bg-red-500/80"></div>
          <div className="w-3 h-3 rounded-full bg-yellow-500/80"></div>
          <div className="w-3 h-3 rounded-full bg-green-500/80"></div>
        </div>
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <span className="text-xs font-mono text-neutral-500">{title}</span>
        </div>
      </div>
      {/* Terminal Body */}
      <div className="p-6 md:p-8 bg-black/40 flex-1 font-mono">
        {children}
      </div>
    </motion.div>
  );
};

const InteractiveEdgeMap = () => {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  
  return (
    <div className="absolute inset-0 bg-violet-accent/5 backdrop-blur-sm border border-violet-accent/20 rounded-xl glow-border p-4 md:p-6 flex flex-col overflow-hidden">
      <div className="text-xs text-violet-accent/80 mb-6 font-mono flex justify-between items-center bg-black/50 px-3 py-1.5 rounded relative z-10 border border-violet-accent/20 backdrop-blur-md">
        <span>EDGE_ROUTING_MAP_//</span>
        <Server size={14} className="animate-pulse" />
      </div>
      
      <div className="flex-1 w-full relative grid grid-cols-6 gap-2 md:gap-3 z-10">
        {Array.from({ length: 24 }).map((_, i) => (
          <div 
            key={i} 
            onMouseEnter={() => setHoveredIndex(i)}
            onMouseLeave={() => setHoveredIndex(null)}
            className={`border rounded flex items-center justify-center transition-all duration-300 cursor-crosshair ${
              hoveredIndex === i ? 'bg-violet-accent/40 border-violet-accent scale-110 shadow-[0_0_15px_#8b5cf6] z-20' : 'bg-black/40 border-violet-accent/20 hover:bg-violet-accent/20'
            }`}
          >
            <span className={`font-mono text-[8px] md:text-[10px] ${hoveredIndex === i ? 'text-white font-bold' : 'text-violet-accent/40'}`}>
              0x{i.toString(16).padStart(2, '0').toUpperCase()}
            </span>
          </div>
        ))}
      </div>
      
      <div className="mt-6 h-14 bg-black/60 border border-violet-accent/30 rounded p-3 font-mono text-xs md:text-sm text-green-400 overflow-hidden relative shadow-[inset_0_0_10px_rgba(0,0,0,0.8)] flex items-center">
        {hoveredIndex !== null ? (
          <div key={hoveredIndex}>
            <TypewriterText 
              text={`> Analyzing node 0x${hoveredIndex.toString(16).padStart(2, '0').toUpperCase()}... Status: SECURE. Latency: ${Math.floor(Math.random() * 20 + 2)}ms`} 
              speed={0.01} 
            />
          </div>
        ) : (
          <span className="text-violet-accent/50 animate-pulse">&gt; Hover over map nodes to inspect system...</span>
        )}
      </div>
    </div>
  );
};

// --- Main App ---

export default function App() {
  return (
    <div className="relative min-h-screen bg-black text-white font-mono selection:bg-violet-accent selection:text-white overflow-hidden pb-12">
      {/* Background industrial grid */}
      <div className="absolute inset-0 bg-industrial-grid opacity-60 z-0 select-none pointer-events-none"></div>

      {/* Floating code snippets background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none z-0 opacity-20">
        <motion.pre 
          initial={{ y: "100%", opacity: 0 }} 
          animate={{ y: "-100%", opacity: 0.4 }} 
          transition={{ repeat: Infinity, duration: 40, ease: "linear" }}
          className="absolute left-10 text-xs text-violet-accent/40"
        >
{`import { deploy } from '@propello/core';
const sys = new System({
  target: 'edge-network',
  redundancy: true,
  encryption: 'AES-256-GCM',
});
await sys.initialize();`}
        </motion.pre>
        <motion.pre 
          initial={{ y: "100%", opacity: 0 }} 
          animate={{ y: "-100%", opacity: 0.3 }} 
          transition={{ repeat: Infinity, duration: 30, ease: "linear", delay: 15 }}
          className="absolute right-20 text-xs text-violet-accent/30"
        >
{`function routeTraffic(req) {
  if (req.isBot) drop();
  else forward(req, bestRegion());
}`}
        </motion.pre>
      </div>

      {/* Intense Top Glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-5xl h-[300px] bg-violet-accent/20 blur-[150px] rounded-full pointer-events-none z-0"></div>

      <div className="relative z-10 w-full max-w-6xl mx-auto px-4 sm:px-8 md:px-12 pt-16 md:pt-24 lg:pt-32">
        
        {/* Navigation / Wordmark */}
        <header className="mb-24 h-6">
          <TypewriterText 
            text="> propello.online --status active --secure" 
            className="text-xs md:text-sm tracking-widest text-violet-accent uppercase glow-text"
            speed={0.03}
          />
        </header>

        {/* HERO SECTION */}
        <section className="mb-32 md:mb-48 relative">
          <div className="flex flex-col lg:flex-row gap-12 items-center">
            
            {/* Left Content */}
            <div className="flex-1 w-full">
              <TypewriterText 
                as="h1"
                text="PROPELLO: INDUSTRIAL DIGITAL INFRA." 
                delay={0.5}
                speed={0.05}
                showCursor={true}
                className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold tracking-tighter leading-tight text-neutral-100 mb-8 glow-text uppercase"
              />
              
              <div className="max-w-2xl min-h-[100px] mb-12">
                <TypewriterText 
                  text="We design and deploy high-performance websites for the world's most demanding industries. Built for scale. Optimized for the job site."
                  delay={3.5}
                  speed={0.015}
                  className="text-lg md:text-xl text-neutral-400 font-sans leading-relaxed"
                />
              </div>

              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 6.5, duration: 0.5 }}
              >
                <a 
                  href="tel:+16414065667"
                  className="group relative inline-flex items-center justify-center px-10 py-5 bg-black border-2 border-violet-accent text-violet-accent font-bold tracking-[0.2em] uppercase transition-all duration-300 hover:bg-violet-accent hover:text-black glow-border"
                >
                  <span className="absolute inset-0 bg-violet-accent opacity-20 group-hover:opacity-0 animate-pulse"></span>
                  <span className="relative flex items-center gap-3 mr-2">
                    <Terminal size={20} className="animate-pulse" />
                    DIRECT LINE: +1 (641) 406-5667
                  </span>
                </a>
              </motion.div>
            </div>

            {/* Right Graph / Visualizer */}
            <motion.div 
              className="flex-1 w-full h-[300px] lg:h-[400px] relative mt-12 lg:mt-0 lg:ml-12"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 2, duration: 1 }}
            >
              <InteractiveEdgeMap />
            </motion.div>

          </div>
        </section>

        {/* THE CAPABILITIES */}
        <section className="mb-32 md:mb-48 relative z-20">
          <div className="mb-12 h-8">
            <TypewriterText 
              text="$ cat ./capabilities.log" 
              className="text-violet-accent text-xl font-bold glow-text" 
              speed={0.05}
            />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-6">
            
            {/* Card 1 */}
            <div className="lg:col-span-7">
              <TerminalWindow title="prototyping.sh" delay={0.2}>
                <div className="text-violet-accent mb-6 animate-pulse">
                  <Microchip size={36} />
                </div>
                <h3 className="text-2xl font-bold tracking-tight mb-4 text-white glow-text uppercase">Rapid Prototyping</h3>
                <TypewriterText 
                  text="Functional staging environments delivered in 48 hours."
                  delay={1.5}
                  speed={0.02}
                  className="text-neutral-400 leading-relaxed font-sans"
                />
                <div className="mt-6 p-4 bg-black/60 rounded border border-neutral-800 text-xs text-neutral-500 font-mono">
                  <span className="text-green-400">SUCCESS</span>: Build complete in 42.1s
                </div>
              </TerminalWindow>
            </div>

            {/* Card 2 */}
            <div className="lg:col-span-5">
              <TerminalWindow title="edge_route.ts" delay={0.4}>
                <div className="text-violet-accent mb-6 animate-pulse">
                  <Zap size={36} />
                </div>
                <h3 className="text-2xl font-bold tracking-tight mb-4 text-white glow-text uppercase">Edge Performance</h3>
                <TypewriterText 
                  text="Websites optimized for sub-2 second load times on low-signal 4G."
                  delay={2.5}
                  speed={0.02}
                  className="text-neutral-400 leading-relaxed font-sans"
                />
                 <div className="mt-6 flex items-end gap-2 h-12">
                   {[40, 25, 60, 30, 15, 45, 20].map((h, i) => (
                     <motion.div 
                        key={i}
                        animate={{ height: [h, h*0.5, h*1.2, h] }}
                        transition={{ repeat: Infinity, duration: 1.5 + (i * 0.2) }}
                        className="w-full bg-violet-accent/60 glow-border rounded-t"
                     />
                   ))}
                 </div>
              </TerminalWindow>
            </div>

            {/* Card 3 */}
            <div className="lg:col-span-5">
              <TerminalWindow title="ai_capture.js" delay={0.6}>
                <div className="text-violet-accent mb-6 animate-pulse">
                  <Code2 size={36} />
                </div>
                <h3 className="text-2xl font-bold tracking-tight mb-4 text-white glow-text uppercase">AI Lead Capture</h3>
                <TypewriterText 
                  text="Automated 24/7 lead routing via encrypted SMS gateways."
                  delay={3.5}
                  speed={0.02}
                  className="text-neutral-400 leading-relaxed font-sans"
                />
                <div className="mt-6 p-4 bg-black/60 rounded border border-neutral-800 text-xs font-mono">
                  <TypewriterText text="> Incoming connection..." delay={5.5} speed={0.03} className="text-violet-accent block mb-1" />
                  <TypewriterText text="> Lead parsed & routed" delay={6.5} speed={0.03} className="text-green-400 block" />
                </div>
              </TerminalWindow>
            </div>

            {/* Card 4 */}
            <div className="lg:col-span-7">
               <TerminalWindow title="system_guard.rs" delay={0.8}>
                <div className="text-violet-accent mb-6 animate-pulse">
                  <Shield size={36} />
                </div>
                <h3 className="text-2xl font-bold tracking-tight mb-4 text-white glow-text uppercase">Security-First</h3>
                <TypewriterText 
                  text="Integrated SSL, DDoS protection, and full domain management."
                  delay={4.5}
                  speed={0.02}
                  className="text-neutral-400 leading-relaxed font-sans"
                />
                <div className="mt-6 grid grid-cols-3 gap-2">
                  <div className="bg-black/50 p-2 text-center border border-violet-accent/30 rounded">
                    <div className="text-[10px] text-neutral-500 mb-1">SSL/TLS</div>
                    <div className="text-green-400 text-sm font-bold glow-text">ACTIVE</div>
                  </div>
                  <div className="bg-black/50 p-2 text-center border border-violet-accent/30 rounded">
                    <div className="text-[10px] text-neutral-500 mb-1">DDoS MITIGATION</div>
                    <div className="text-green-400 text-sm font-bold glow-text">ACTIVE</div>
                  </div>
                  <div className="bg-black/50 p-2 text-center border border-violet-accent/30 rounded">
                    <div className="text-[10px] text-neutral-500 mb-1">WAF RULES</div>
                    <div className="text-green-400 text-sm font-bold glow-text">ENFORCED</div>
                  </div>
                </div>
              </TerminalWindow>
            </div>

          </div>
        </section>

        {/* THE PRICING (The Infrastructure Standard) */}
        <section className="mb-32 md:mb-48 flex justify-center w-full">
          <TerminalWindow title="execute_billing.sh" delay={0.2}>
            <div className="px-4 py-8 md:p-12 text-center relative max-w-4xl mx-auto flex flex-col items-center">
                <div className="absolute inset-0 bg-violet-accent/10 opacity-50 blur-[50px] pointer-events-none rounded-full"></div>
                
                <h2 className="text-sm md:text-md tracking-[0.3em] text-violet-accent uppercase font-bold mb-8 text-center glow-text h-6">
                  <TypewriterText text="[ THE INFRASTRUCTURE STANDARD ]" speed={0.05} />
                </h2>
                
                <div className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-white mb-8 mt-4 h-[100px] md:h-16 flex items-center justify-center">
                  <TypewriterText text="$500 Initial Setup / $97 Monthly Retainer." showCursor={true} delay={2.0} speed={0.03} className="glow-text" />
                </div>
                
                <div className="text-lg md:text-xl text-neutral-400 max-w-2xl mx-auto leading-relaxed font-sans h-24">
                  <TypewriterText 
                    text="A transparent fee for total digital sovereignty. Includes deployment, hosting, and unlimited concierge updates." 
                    delay={4.0} 
                    speed={0.02} 
                  />
                </div>
            </div>
          </TerminalWindow>
        </section>

        {/* THE SIGNATURE (Footer) */}
        <footer className="border-t border-violet-accent/30 pt-16 pb-8 relative z-20">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-12">
            <div className="max-w-md">
              <div className="w-16 h-[2px] bg-violet-accent glow-border mb-6"></div>
              <div className="text-neutral-400 text-sm leading-relaxed tracking-wide font-sans">
                <TypewriterText text="Propello is a technical agency led by Mo Radford, Principal Architect." speed={0.02} delay={0.5} />
              </div>
            </div>
            
            <div className="text-left md:text-right">
              <div className="text-xs tracking-[0.2em] text-violet-accent uppercase font-bold mb-3 glow-text">
                &gt; Initiate.Connection()
              </div>
              <motion.a 
                href="tel:+16414065667" 
                whileHover={{ scale: 1.05, textShadow: "0 0 20px #8B5CF6" }}
                className="block text-3xl md:text-5xl font-bold tracking-tighter text-white transition-all duration-300 relative inline-block mb-6 md:mb-8"
              >
                +1 (641) 406-5667
              </motion.a>
              <br />
              <motion.a 
                href="mailto:mo.radford@propello.online" 
                whileHover={{ scale: 1.05, textShadow: "0 0 20px #8B5CF6" }}
                className="block text-xl md:text-2xl font-mono tracking-tighter text-violet-accent transition-all duration-300 relative inline-block glow-text hover:text-white"
              >
                mo.radford@propello.online
                <span className="absolute -bottom-2 left-0 w-full h-[2px] bg-violet-accent opacity-50"></span>
              </motion.a>
            </div>
          </div>
          
          <div className="mt-24 text-xs text-neutral-500 font-mono tracking-widest uppercase flex flex-col md:flex-row justify-between items-center gap-4">
            <span>© {new Date().getFullYear()} PROPELLO.ONLINE</span>
            <div className="flex items-center gap-2 text-violet-accent">
              <span className="w-2 h-2 rounded-full bg-violet-accent animate-pulse glow-border"></span>
              ALL SYSTEMS OPERATIONAL
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
}
