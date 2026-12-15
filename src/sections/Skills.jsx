
import {
    Code2,
    Monitor,
    Server,
    BrainCircuit,
    Database,
    Globe
} from "lucide-react";

function Skills() {
    return (
        <section id="skills" className="py-24 md:py-32">

            <div className="max-w-7xl mx-auto px-6">

                {/* Section Heading */}
                <div className="mb-16">
                    <p className="text-primary font-medium mb-3">
                        MY TECHNICAL TOOLKIT
                    </p>

                    <h2 className="font-heading text-4xl md:text-5xl font-bold">
                        Skills & <span className="text-primary">Technologies.</span>
                    </h2>

                    <p className="text-text-secondary mt-5 max-w-2xl leading-relaxed">
                        Technologies and tools I've learned and used
                        while building projects and exploring software development.
                    </p>
                </div>

                {/* Skills Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

                    {/* FRONTEND */}
                    <div className="p-7 rounded-2xl bg-surface border border-border hover:border-primary/50 transition-all">
                        <div className="flex items-center gap-4 mb-7">
                            <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
                                <Monitor className="text-primary" size={25} />
                            </div>

                            <div>
                                <h3 className="font-heading text-xl font-semibold">
                                    Frontend Development
                                </h3>
                                <p className="text-text-secondary text-sm">
                                    Building user interfaces
                                </p>
                            </div>
                        </div>

                        <div className="flex flex-wrap gap-3">
                            {["HTML5", "CSS3", "JavaScript", "React", "Tailwind CSS", "Responsive Design"].map(skill => (
                                <span key={skill} className="px-4 py-2 rounded-lg bg-background border border-border text-sm text-text-secondary hover:text-primary hover:border-primary/50 transition-all">
                                    {skill}
                                </span>
                            ))}
                        </div>
                    </div>

                    {/* BACKEND */}
                    <div className="p-7 rounded-2xl bg-surface border border-border hover:border-primary/50 transition-all">
                        <div className="flex items-center gap-4 mb-7">
                            <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
                                <Server className="text-primary" size={25} />
                            </div>

                            <div>
                                <h3 className="font-heading text-xl font-semibold">
                                    Backend Development
                                </h3>
                                <p className="text-text-secondary text-sm">
                                    Server-side fundamentals
                                </p>
                            </div>
                        </div>

                        <div className="flex flex-wrap gap-3">
                            {["Node.js", "Express.js", "REST APIs"].map(skill => (
                                <span key={skill} className="px-4 py-2 rounded-lg bg-background border border-border text-sm text-text-secondary hover:text-primary hover:border-primary/50 transition-all">
                                    {skill}
                                </span>
                            ))}
                        </div>
                    </div>

                    {/* DATABASE & DATA */}
                    <div className="p-7 rounded-2xl bg-surface border border-border hover:border-primary/50 transition-all">
                        <div className="flex items-center gap-4 mb-7">
                            <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
                                <Database className="text-primary" size={25} />
                            </div>

                            <div>
                                <h3 className="font-heading text-xl font-semibold">
                                    Database & Data
                                </h3>
                                <p className="text-text-secondary text-sm">
                                    Working with data
                                </p>
                            </div>
                        </div>

                        <div className="flex flex-wrap gap-3">
                            {["SQL", "Python", "NumPy", "Pandas"].map(skill => (
                                <span key={skill} className="px-4 py-2 rounded-lg bg-background border border-border text-sm text-text-secondary hover:text-primary hover:border-primary/50 transition-all">
                                    {skill}
                                </span>
                            ))}
                        </div>
                    </div>

                    {/* CMS & TOOLS */}
                    <div className="p-7 rounded-2xl bg-surface border border-border hover:border-primary/50 transition-all">
                        <div className="flex items-center gap-4 mb-7">
                            <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
                                <Globe className="text-primary" size={25} />
                            </div>

                            <div>
                                <h3 className="font-heading text-xl font-semibold">
                                    CMS & Other Tools
                                </h3>
                                <p className="text-text-secondary text-sm">
                                    Websites and productivity
                                </p>
                            </div>
                        </div>

                        <div className="flex flex-wrap gap-3">
                            {["WordPress", "Elementor", "WooCommerce", "Git", "GitHub", "Excel"].map(skill => (
                                <span key={skill} className="px-4 py-2 rounded-lg bg-background border border-border text-sm text-text-secondary hover:text-primary hover:border-primary/50 transition-all">
                                    {skill}
                                </span>
                            ))}
                        </div>
                    </div>

                </div>
            </div>
        </section>
    );
}

export default Skills;
