import Link from "next/link";
import LorenzAttractor from "@/components/simulations/LorenzAttractor";
import { FadeIn, StaggerContainer, ScaleIn } from "@/components/MotionWrapper";

export default function Home() {
  return (
    <main className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden bg-bg-color">
      {/* Background Simulation */}
      <div className="absolute inset-0 z-0 opacity-40">
         <LorenzAttractor interactive={false} scale={15} speed={0.5} />
      </div>

      <StaggerContainer className="relative z-10 text-center max-w-4xl px-6">
        <FadeIn delay={0.2} className="glass-panel p-10 md:p-14 rounded-3xl border border-glass-border/30 shadow-2xl backdrop-blur-xl bg-glass-bg/20">
          <span className="text-accent-glow tracking-[0.3em] font-semibold text-sm uppercase mb-6 block animate-pulse-slow">
            Interactive Digital Book
          </span>
          <h1 className="text-6xl md:text-8xl font-serif text-white mb-6 leading-tight drop-shadow-lg">
            The <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent-glow to-secondary-accent">Butterfly Effect</span>
          </h1>
          <p className="text-lg md:text-xl text-text-secondary mb-10 leading-relaxed font-light max-w-2xl mx-auto">
            "Does the flap of a butterfly’s wings in Brazil set off a tornado in Texas?"<br/>
            Dive into the mathematics of <span className="text-white font-medium">chaos theory</span> through a deeply immersive experience.
          </p>
          
          <ScaleIn delay={0.4}>
            <Link 
              href="/read/intro" 
              className="group relative inline-flex items-center justify-center px-10 py-5 font-semibold text-white transition-all duration-300 rounded-full bg-gradient-to-r from-accent to-indigo-600 hover:from-accent-glow hover:to-accent shadow-lg shadow-accent/25 hover:shadow-accent/50 hover:-translate-y-1 overflow-hidden"
            >
              <span className="relative z-10 flex items-center gap-2">
                Start Reading
                <svg className="w-5 h-5 transition-transform duration-300 group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                </svg>
              </span>
              <div className="absolute inset-0 -z-10 bg-gradient-to-r from-transparent via-white/20 to-transparent translate-x-[-100%] group-hover:animate-shimmer" />
            </Link>
          </ScaleIn>
        </FadeIn>
      </StaggerContainer>

      <FadeIn delay={0.8} className="absolute bottom-8 left-0 right-0 text-center">
        <p className="text-text-dim text-sm font-medium tracking-wide">
          © 2026 Antigravity Publishing
        </p>
      </FadeIn>
    </main>
  );
}
