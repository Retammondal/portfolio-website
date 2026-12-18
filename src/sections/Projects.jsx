
import { ArrowUpRight, Code, Code2, ExternalLink, Table, TableCellsMerge, TableCellsSplitIcon } from "lucide-react";
import { FaGit } from "react-icons/fa6";

function Projects() {
    return (
        <section id="projects" className="py-24 md:py-32">

            <div className="max-w-7xl mx-auto px-6">

                {/* SECTION HEADING */}
                <div className="mb-16">
                    <p className="text-primary font-medium mb-3">
                        MY RECENT WORK
                    </p>

                    <h2 className="font-heading text-4xl md:text-5xl font-bold">
                        Featured <span className="text-primary">Projects.</span>
                    </h2>

                    <p className="text-text-secondary mt-5 max-w-2xl leading-relaxed">
                        A selection of projects where I've applied
                        my skills to build practical web experiences
                        and solve real development challenges.
                    </p>
                </div>

                {/* PROJECT GRID */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">

                    {/* PROJECT 1 — EVENTSPHERE */}
                    <div className="group rounded-2xl overflow-hidden bg-surface border border-border hover:border-primary/50 transition-all duration-300">

                        {/* Project Preview */}
                        <div className="h-64 bg-gradient-to-br from-indigo-950 via-slate-900 to-cyan-950 flex items-center justify-center relative overflow-hidden">
                            <div className="absolute inset-0 opacity-20 bg-[radial-gradient(circle_at_center,_#22D3EE,_transparent_60%)]" />

                            <div className="relative text-center">
                                <p className="text-4xl font-heading font-bold text-white">
                                    Event<span className="text-cyan-400">Sphere</span>
                                </p>
                                <p className="text-slate-300 text-sm mt-2">
                                    Discover. Explore. Experience.
                                </p>
                            </div>

                            <span className="absolute top-5 right-5 text-xs bg-black/30 text-white px-3 py-1.5 rounded-full border border-white/10">
                                React Project
                            </span>
                        </div>

                        {/* Project Details */}
                        <div className="p-7 space-y-5">

                            <div>
                                <h3 className="font-heading text-2xl font-bold mb-3">
                                    EventSphere
                                </h3>

                                <p className="text-text-secondary text-sm leading-relaxed">
                                    An event discovery application built
                                    with React, featuring event browsing,
                                    search, favourites, API integration
                                    and infinite scrolling.
                                </p>
                            </div>

                            <div className="flex flex-wrap gap-2">
                                {["React", "Redux Toolkit", "Axios", "Tailwind CSS"].map(item => (
                                    <span key={item} className="text-xs px-3 py-1.5 rounded-md bg-primary/10 text-primary">
                                        {item}
                                    </span>
                                ))}
                            </div>

                            <div className="flex items-center gap-5 pt-3 border-t border-border">
                                <a href="#" className="inline-flex items-center gap-2 text-sm font-semibold hover:text-primary transition-colors">
                                    <Code2 size={18} />
                                    Source Code
                                </a>

                                <a href="#" className="inline-flex items-center gap-2 text-sm font-semibold text-primary hover:gap-3 transition-all">
                                    Live Demo
                                    <ArrowUpRight size={18} />
                                </a>
                            </div>
                        </div>
                    </div>

                    {/* PROJECT 2 — SHOPSMART */}
                    <div className="group rounded-2xl overflow-hidden bg-surface border border-border hover:border-primary/50 transition-all duration-300">

                        <div className="h-64 bg-gradient-to-br from-blue-950 via-slate-900 to-emerald-950 flex items-center justify-center relative overflow-hidden">
                            <div className="absolute inset-0 opacity-20 bg-[radial-gradient(circle_at_center,_#22D3EE,_transparent_60%)]" />

                            <div className="relative text-center">
                                <p className="text-4xl font-heading font-bold text-white">
                                    Shop<span className="text-cyan-400">Smart</span>
                                </p>
                                <p className="text-slate-300 text-sm mt-2">
                                    Smart shopping experience.
                                </p>
                            </div>

                            <span className="absolute top-5 right-5 text-xs bg-black/30 text-white px-3 py-1.5 rounded-full border border-white/10">
                                JavaScript Project
                            </span>
                        </div>

                        <div className="p-7 space-y-5">

                            <div>
                                <h3 className="font-heading text-2xl font-bold mb-3">
                                    ShopSmart
                                </h3>

                                <p className="text-text-secondary text-sm leading-relaxed">
                                    A shopping cart application with
                                    product management, cart updates,
                                    persistent data using localStorage
                                    and asynchronous checkout handling.
                                </p>
                            </div>

                            <div className="flex flex-wrap gap-2">
                                {["JavaScript", "Tailwind CSS", "localStorage", "Promises"].map(item => (
                                    <span key={item} className="text-xs px-3 py-1.5 rounded-md bg-primary/10 text-primary">
                                        {item}
                                    </span>
                                ))}
                            </div>

                            <div className="flex items-center gap-5 pt-3 border-t border-border">
                                <a href="#" className="inline-flex items-center gap-2 text-sm font-semibold hover:text-primary transition-colors">
                                    <Code2 size={18} />
                                    Source Code
                                </a>

                                <a href="#" className="inline-flex items-center gap-2 text-sm font-semibold text-primary hover:gap-3 transition-all">
                                    Live Demo
                                    <ArrowUpRight size={18} />
                                </a>
                            </div>
                        </div>
                    </div>

                    {/* PROJECT 3 — CINESCOPE */}
                    <div className="group rounded-2xl overflow-hidden bg-surface border border-border hover:border-primary/50 transition-all duration-300">

                        <div className="h-64 bg-gradient-to-br from-purple-950 via-slate-900 to-pink-950 flex items-center justify-center relative overflow-hidden">
                            <div className="absolute inset-0 opacity-20 bg-[radial-gradient(circle_at_center,_#a78bfa,_transparent_60%)]" />

                            <div className="relative text-center">
                                <p className="text-4xl font-heading font-bold text-white">
                                    Cine<span className="text-purple-400">Scope</span>
                                </p>
                                <p className="text-slate-300 text-sm mt-2">
                                    Explore the world of movies.
                                </p>
                            </div>

                            <span className="absolute top-5 right-5 text-xs bg-black/30 text-white px-3 py-1.5 rounded-full border border-white/10">
                                JavaScript Project
                            </span>
                        </div>

                        <div className="p-7 space-y-5">

                            <div>
                                <h3 className="font-heading text-2xl font-bold mb-3">
                                    CineScope
                                </h3>

                                <p className="text-text-secondary text-sm leading-relaxed">
                                    A movie discovery application using
                                    the OMDb API, with movie search,
                                    filtering, year selection and
                                    pagination.
                                </p>
                            </div>

                            <div className="flex flex-wrap gap-2">
                                {["JavaScript", "OMDb API", "Tailwind CSS", "Async/Await"].map(item => (
                                    <span key={item} className="text-xs px-3 py-1.5 rounded-md bg-primary/10 text-primary">
                                        {item}
                                    </span>
                                ))}
                            </div>

                            <div className="flex items-center gap-5 pt-3 border-t border-border">
                                <a href="#" className="inline-flex items-center gap-2 text-sm font-semibold hover:text-primary transition-colors">
                                    <Code2 size={18} />
                                    Source Code
                                </a>

                                <a href="#" className="inline-flex items-center gap-2 text-sm font-semibold text-primary hover:gap-3 transition-all">
                                    Live Demo
                                    <ArrowUpRight size={18} />
                                </a>
                            </div>
                        </div>
                    </div>

                </div>
            </div>
        </section>
    );
}

export default Projects;
