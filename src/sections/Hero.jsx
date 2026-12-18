
import { ArrowUpRight, Download, Code2, TableProperties, Table2Icon } from "lucide-react";
import profileImage from "../assets/images/profileImage.webp";
import { FaGithub, FaLinkedin } from "react-icons/fa";

function Hero() {
    return (
        <section
            id="home"
            className="relative min-h-screen flex items-center overflow-hidden"
        >
            {/* Background decoration */}
            <div className="absolute top-20 right-0 w-96 h-96 bg-primary/10 rounded-full blur-[120px] pointer-events-none" />

            <div className="max-w-7xl w-full mx-auto px-6 pt-32 pb-20 grid grid-cols-1 md:grid-cols-2 gap-16 items-center relative z-10">

                {/* LEFT CONTENT */}
                <div className="space-y-7">

                    <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-border bg-surface text-sm text-text-secondary">
                        <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
                        Available for opportunities
                    </div>

                    <div className="space-y-3">
                        <p className="text-xl text-text-secondary font-medium">
                            Hi, I'm <span className="text-primary">Retam</span> 👋
                        </p>

                        <h1 className="font-heading text-5xl md:text-6xl lg:text-7xl font-bold leading-tight tracking-tight">
                            Building Digital
                            <span className="text-primary block">
                                Experiences
                            </span>
                            That Matter.
                        </h1>
                    </div>

                    <p className="text-text-secondary text-lg leading-relaxed max-w-xl">
                        I'm a Frontend Developer passionate about building
                        modern, responsive web applications using React
                        and JavaScript, while exploring AI and Machine Learning.
                    </p>

                    {/* CTA BUTTONS */}
                    <div className="flex flex-wrap gap-4 pt-2">
                        <a
                            href="#projects"
                            className="inline-flex items-center gap-2 bg-primary hover:bg-primary-hover text-surface font-semibold px-7 py-3.5 rounded-xl transition-all duration-300"
                        >
                            View Projects
                            <ArrowUpRight size={19} />
                        </a>

                        <a
                            href="#contact"
                            className="inline-flex items-center gap-2 border border-border hover:border-primary hover:text-primary px-7 py-3.5 rounded-xl font-semibold transition-all duration-300"
                        >
                            Contact Me
                        </a>

                        <a
                            href="./public/resume/Retam.Mondal.CV.pdf"
                            download="Retam_Mondal_Resume.pdf"
                            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl border border-border text-text-primary font-semibold hover:border-primary hover:text-primary transition-all"
                        >
                            <Download size={18} />
                            Download Resume
                        </a>

                    </div>

                    {/* SOCIAL LINKS */}
                    <div className="flex items-center gap-5 pt-5">
                        <span className="text-sm text-text-secondary">
                            Find me on
                        </span>

                        <a href="https://github.com/Retammondal" target="_blank" rel="noreferrer" aria-label="GitHub" className="text-text-secondary hover:text-primary transition-colors">
                            <FaGithub size={22} />               {/* GItHub Icon */}
                        </a>

                        <a href="https://www.linkedin.com/in/retam-mondal-work/" aria-label="LinkedIn" className="text-text-secondary hover:text-primary transition-colors">
                            <FaLinkedin size={22} />                      {/* Linkedin Icon */}
                        </a>
                    </div>
                </div>

                {/* RIGHT CONTENT */}
                <div className="relative flex items-center justify-center">

                    <div className="absolute w-72 h-72 md:w-96 md:h-96 rounded-full border border-primary/20" />

                    <div className="relative w-64 h-64 md:w-80 md:h-80 rounded-3xl bg-surface border border-border shadow-2xl flex flex-col items-center justify-center gap-5">

                        <div className="w-24 h-24 rounded-2xl bg-primary/10 flex items-center justify-center">
                            <Code2 size={52} className="text-primary" />
                        </div>

                        <div className="text-center space-y-2">
                            <h2 className="font-heading text-2xl font-bold">
                                Developer
                            </h2>
                            <p className="text-text-secondary text-sm">
                                Turning ideas into reality.
                            </p>
                        </div>

                        <div className="flex gap-2">
                            <span className="px-3 py-1 rounded-full bg-primary/10 text-primary text-xs">React</span>
                            <span className="px-3 py-1 rounded-full bg-primary/10 text-primary text-xs">JavaScript</span>
                        </div>
                    </div>


                    <div className="absolute -bottom-5 -left-2 md:left-0 bg-surface border border-border rounded-xl px-5 py-3 shadow-xl">
                        <p className="text-sm font-semibold">Frontend Developer</p>
                        <p className="text-xs text-text-secondary">Building for the web</p>
                    </div>
                </div>

            </div>
        </section>
    );
}

export default Hero;
