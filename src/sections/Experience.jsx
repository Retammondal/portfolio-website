
import { BriefcaseBusiness, Code2, Globe, ArrowUpRight } from "lucide-react";

function Experience() {
    return (
        <section id="experience" className="py-24 md:py-32">

            <div className="max-w-7xl mx-auto px-6">

                {/* SECTION HEADING */}
                <div className="mb-16">
                    <p className="text-primary font-medium mb-3">
                        MY JOURNEY
                    </p>

                    <h2 className="font-heading text-4xl md:text-5xl font-bold">
                        Experience & <span className="text-primary">Growth.</span>
                    </h2>

                    <p className="text-text-secondary mt-5 max-w-2xl leading-relaxed">
                        My journey through practical development,
                        independent projects and continuous learning.
                    </p>
                </div>

                {/* EXPERIENCE CARD */}
                <div className="relative max-w-4xl">

                    {/* Timeline Line */}
                    <div className="absolute left-6 top-8 bottom-8 w-px bg-border" />

                    <div className="relative pl-16 pb-12">

                        {/* Timeline Dot */}
                        <div className="absolute left-[17px] top-2 w-[19px] h-[19px] rounded-full bg-primary border-4 border-background" />

                        <div className="p-7 md:p-9 rounded-2xl bg-surface border border-border hover:border-primary/50 transition-all">

                            <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 mb-6">

                                <div>
                                    <span className="text-primary text-sm font-medium">
                                        Independent Work
                                    </span>

                                    <h3 className="font-heading text-2xl font-bold mt-2">
                                        Web Development
                                    </h3>

                                    <p className="text-text-secondary text-sm mt-2">
                                        WordPress · Frontend Development
                                    </p>
                                </div>

                                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
                                    <BriefcaseBusiness size={25} className="text-primary" />
                                </div>
                            </div>

                            <p className="text-text-secondary leading-relaxed mb-6">
                                Gained practical experience creating
                                WordPress websites, working with Elementor
                                and WooCommerce, and exploring custom
                                website development using HTML, CSS
                                and JavaScript.
                            </p>

                            <div className="space-y-3">
                                <div className="flex items-start gap-3">
                                    <Code2 size={19} className="text-primary mt-1 shrink-0" />
                                    <p className="text-sm text-text-secondary">
                                        Built practice websites and worked
                                        on selected client website projects.
                                    </p>
                                </div>

                                <div className="flex items-start gap-3">
                                    <Globe size={19} className="text-primary mt-1 shrink-0" />
                                    <p className="text-sm text-text-secondary">
                                        Worked with website customization,
                                        plugins, SEO and responsive layouts.
                                    </p>
                                </div>
                            </div>

                        </div>
                    </div>

                    {/* SECOND TIMELINE ITEM */}
                    <div className="relative pl-16">

                        <div className="absolute left-[17px] top-2 w-[19px] h-[19px] rounded-full bg-primary border-4 border-background" />

                        <div className="p-7 md:p-9 rounded-2xl bg-surface border border-border hover:border-primary/50 transition-all">

                            <div className="flex items-center gap-4 mb-5">
                                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
                                    <Code2 size={25} className="text-primary" />
                                </div>

                                <div>
                                    <span className="text-primary text-sm font-medium">
                                        Personal Projects
                                    </span>

                                    <h3 className="font-heading text-xl font-bold mt-1">
                                        Frontend Development
                                    </h3>
                                </div>
                            </div>

                            <p className="text-text-secondary leading-relaxed">
                                Applying JavaScript and React concepts
                                through practical applications, including
                                API integration, state management,
                                responsive interfaces and browser storage.
                            </p>

                        </div>
                    </div>

                </div>
            </div>
        </section>
    );
}

export default Experience;
