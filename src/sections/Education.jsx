
import { GraduationCap, BookOpen, BrainCircuit } from "lucide-react";

function Education() {
    return (
        <section id="education" className="py-24 md:py-32">

            <div className="max-w-7xl mx-auto px-6">

                {/* SECTION HEADING */}
                <div className="mb-16">
                    <p className="text-primary font-medium mb-3">
                        MY ACADEMIC BACKGROUND
                    </p>

                    <h2 className="font-heading text-4xl md:text-5xl font-bold">
                        Education & <span className="text-primary">Learning.</span>
                    </h2>

                    <p className="text-text-secondary mt-5 max-w-2xl leading-relaxed">
                        My academic foundation and ongoing journey
                        of learning new technologies.
                    </p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">

                    {/* FORMAL EDUCATION */}
                    <div className="p-8 rounded-2xl bg-surface border border-border">

                        <div className="flex items-center gap-4 mb-8">
                            <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
                                <GraduationCap size={26} className="text-primary" />
                            </div>

                            <div>
                                <h3 className="font-heading text-xl font-semibold">
                                    Formal Education
                                </h3>
                                <p className="text-text-secondary text-sm">
                                    Academic qualification
                                </p>
                            </div>
                        </div>

                        <div className="relative pl-8 border-l border-border">

                            <div className="absolute -left-[6px] top-2 w-3 h-3 rounded-full bg-primary" />

                            <p className="text-primary text-sm font-medium mb-2">
                                2022
                            </p>

                            <h4 className="font-heading text-xl font-semibold">
                                Higher Secondary
                            </h4>

                            <p className="text-text-secondary text-sm mt-2">
                                Science Stream (PCM)
                            </p>

                            <p className="text-text-secondary text-sm mt-3 leading-relaxed">
                                Completed Higher Secondary education
                                with a foundation in Physics, Chemistry
                                and Mathematics.
                            </p>
                        </div>

                    </div>

                    {/* CONTINUOUS LEARNING */}
                    <div className="p-8 rounded-2xl bg-surface border border-border">

                        <div className="flex items-center gap-4 mb-8">
                            <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
                                <BookOpen size={25} className="text-primary" />
                            </div>

                            <div>
                                <h3 className="font-heading text-xl font-semibold">
                                    Continuous Learning
                                </h3>
                                <p className="text-text-secondary text-sm">
                                    Expanding my technical knowledge
                                </p>
                            </div>
                        </div>

                        <div className="space-y-6">

                            <div className="flex gap-4">
                                <div className="w-10 h-10 shrink-0 rounded-lg bg-primary/10 flex items-center justify-center">
                                    <GraduationCap size={21} className="text-primary" />
                                </div>

                                <div>
                                    <h4 className="font-semibold">
                                        Full-Stack Web Development
                                    </h4>
                                    <p className="text-text-secondary text-sm mt-1">
                                        HTML, CSS, JavaScript, React,
                                        Node.js and Express.js.
                                    </p>
                                </div>
                            </div>

                            <div className="flex gap-4">
                                <div className="w-10 h-10 shrink-0 rounded-lg bg-primary/10 flex items-center justify-center">
                                    <BrainCircuit size={21} className="text-primary" />
                                </div>

                                <div>
                                    <h4 className="font-semibold">
                                        AI & Machine Learning
                                    </h4>
                                    <p className="text-text-secondary text-sm mt-1">
                                        Python, NumPy, Pandas and SQL,
                                        with further AI/ML topics in progress.
                                    </p>
                                </div>
                            </div>

                        </div>

                    </div>

                </div>
            </div>
        </section>
    );
}

export default Education;
