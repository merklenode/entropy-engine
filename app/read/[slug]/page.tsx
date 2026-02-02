import Link from "next/link";
import { notFound } from "next/navigation";
import { getChapter, getChapterSlugs, getAllChapters } from "@/lib/mdx";
import { MDXRemote } from "next-mdx-remote/rsc";
import LorenzAttractor from "@/components/simulations/LorenzAttractor";
import DoublePendulum from "@/components/simulations/DoublePendulum";
import MandelbrotSet from "@/components/simulations/MandelbrotSet";
import LogisticMap from "@/components/simulations/LogisticMap";
import RoundingError from "@/components/simulations/RoundingError";
import NetworkEffect from "@/components/simulations/NetworkEffect";
import MarketCrash from "@/components/simulations/MarketCrash";
import ControlGame from "@/components/simulations/ControlGame";
import RippleEffect from "@/components/simulations/RippleEffect";
import ParticleStorm from "@/components/simulations/ParticleStorm";

export async function generateStaticParams() {
    const slugs = getChapterSlugs();
    return slugs.map((slug) => ({ slug }));
}

export default function ChapterPage({ params }: { params: { slug: string } }) {
    const chapter = getChapter(params.slug);
    const chapters = getAllChapters();
    
    if (!chapter) {
        notFound();
    }

    return (
        <div className="flex min-h-screen bg-[#050510]">
            {/* Sidebar */}
            <aside className="w-80 bg-[#0a0a1a] border-r border-white/10 flex-shrink-0 flex flex-col p-6 overflow-y-auto max-md:hidden h-screen sticky top-0">
                <div className="font-serif text-white text-xl mb-8 pb-4 border-b border-white/10">
                    The Butterfly Effect
                </div>
                <nav className="flex-1">
                    <ul className="space-y-2">
                        {chapters.map((item) => (
                            <li key={item.slug}>
                                <Link 
                                    href={`/read/${item.slug}`}
                                    className={`block p-3 rounded-lg text-sm transition-colors ${params.slug === item.slug ? 'bg-[#6c5ce7] text-white' : 'text-gray-400 hover:text-white hover:bg-white/5'}`}
                                >
                                    {item.meta.title}
                                </Link>
                            </li>
                        ))}
                    </ul>
                </nav>
                <Link href="/" className="text-gray-500 text-sm hover:underline mt-6">← Back to Home</Link>
            </aside>

            {/* Main Content */}
            <main className="flex-1 overflow-y-auto">
                <div className="max-w-4xl mx-auto p-12 md:p-20">
                    <h1 className="font-serif text-5xl md:text-6xl text-white mb-12">{chapter.meta.title}</h1>
                    
                    {/* Render MDX Content */}
                    <div className="prose-custom">
                        <MDXRemote source={chapter.content} />
                    </div>

                    {/* Dynamic Simulation Injection */}
                    {chapter.meta.simulation && (
                        <div className="my-16 interactive-figure">
                            <div className="figure-label">Interactive Simulation</div>
                            <div className="h-[400px] w-full bg-black rounded-lg border border-white/10 overflow-hidden relative">
                                {chapter.meta.simulation === 'lorenz' && <LorenzAttractor />}
                                {chapter.meta.simulation === 'pendulum' && <DoublePendulum />}
                                {chapter.meta.simulation === 'mandelbrot' && <MandelbrotSet />}
                                {chapter.meta.simulation === 'logistic' && <LogisticMap />}
                                {chapter.meta.simulation === 'rounding' && <RoundingError />}
                                {chapter.meta.simulation === 'network' && <NetworkEffect />}
                                {chapter.meta.simulation === 'market' && <MarketCrash />}
                                {chapter.meta.simulation === 'control' && <ControlGame />}
                                {chapter.meta.simulation === 'ripple' && <RippleEffect />}
                                {chapter.meta.simulation === 'storm' && <ParticleStorm />}
                                
                                <div className="absolute bottom-4 right-4 pointer-events-none">
                                    <span className="text-xs text-white/30 uppercase tracking-widest border border-white/20 px-2 py-1 rounded">Live Render</span>
                                </div>
                            </div>
                            <div className="figure-caption text-center mt-3">
                                Click or Interact to see the chaos unfold.
                            </div>
                        </div>
                    )}

                    {/* Mobile Back Link */}
                    <div className="md:hidden mt-12 pt-8 border-t border-white/10">
                        <Link href="/" className="text-[#6c5ce7]">← Home</Link>
                    </div>
                </div>
            </main>
        </div>
    );
}

