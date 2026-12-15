
import {
    Code2,
    Layers3,
    BrainCircuit,
    ArrowUpRight
} from "lucide-react";

function About() {
    return (
        <section id="about" className="py-24 md:py-32">

            <div className="max-w-7xl mx-auto px-6">

                {/* Section Heading */}
                <div className="mb-16">
                    <p className="text-primary font-medium mb-3">
                        GET TO KNOW ME
                    </p>

                    <h2 className="font-heading text-4xl md:text-5xl font-bold">
                        About <span className="text-primary">Me.</span>
                    </h2>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 items-center">

                    {/* LEFT — INTRODUCTION */}
                    <div className="space-y-6">

                        <h3 className="font-heading text-2xl md:text-3xl font-semibold leading-snug">
                            Turning curiosity into
                            <span className="text-primary"> meaningful digital experiences.</span>
                        </h3>

                        <p className="text-text-secondary leading-relaxed">
                            I'm a developer passionate about building
                            modern and user-friendly web applications.
                            I enjoy turning ideas into functional digital
                            experiences and continuously improving my
                            development skills.
                        </p>

                        <p className="text-text-secondary leading-relaxed">
                            My journey includes frontend development
                            with HTML, CSS, JavaScript and React, along
                            with experience exploring WordPress and
                            full-stack technologies.
                        </p>

                        <p className="text-text-secondary leading-relaxed">
                            Currently, I'm expanding my knowledge
                            in Python, data analysis and AI/ML,
                            exploring how these technologies can
                            create smarter applications.
                        </p>

                        <a
                            href="#contact"
                            className="inline-flex items-center gap-2 text-primary font-semibold hover:gap-3 transition-all"
                        >
                            Let's connect
                            <ArrowUpRight size={18} />
                        </a>
                    </div>

                    {/* RIGHT — HIGHLIGHT CARDS */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">

                        <div className="sm:col-span-2 p-7 rounded-2xl bg-surface border border-border hover:border-primary/50 transition-colors">
                            <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-5">
                                <Code2 size={25} className="text-primary" />
                            </div>

                            <h3 className="font-heading text-xl font-semibold mb-2">
                                Frontend Development
                            </h3>

                            <p className="text-text-secondary text-sm leading-relaxed">
                                Building responsive and interactive
                                web experiences using React,
                                JavaScript, HTML and CSS.
                            </p>
                        </div>

                        <div className="p-6 rounded-2xl bg-surface border border-border hover:border-primary/50 transition-colors">
                            <div className="w-11 h-11 rounded-xl bg-primary/10 flex items-center justify-center mb-4">
                                <Layers3 size={23} className="text-primary" />
                            </div>

                            <h3 className="font-heading text-lg font-semibold mb-2">
                                Full-Stack Learning
                            </h3>

                            <p className="text-text-secondary text-sm leading-relaxed">
                                Exploring backend development,
                                APIs and databases.
                            </p>
                        </div>

                        <div className="p-6 rounded-2xl bg-surface border border-border hover:border-primary/50 transition-colors">
                            <div className="w-11 h-11 rounded-xl bg-primary/10 flex items-center justify-center mb-4">
                                <BrainCircuit size={23} className="text-primary" />
                            </div>

                            <h3 className="font-heading text-lg font-semibold mb-2">
                                AI & Data
                            </h3>

                            <p className="text-text-secondary text-sm leading-relaxed">
                                Exploring Python, NumPy,
                                Pandas, SQL and AI/ML.
                            </p>
                        </div>

                    </div>
                </div>
            </div>
        </section>
    );
}

export default About;
