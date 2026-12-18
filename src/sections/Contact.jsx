
import {
    Mail,
    MapPin,
    Send,
    ArrowUpRight,
    Table
} from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa6";

function Contact() {
    return (
        <section
            id="contact"
            className="py-24 px-6 bg-background"
        >
            <div className="max-w-6xl mx-auto">

                {/* Section Heading */}
                <div className="text-center mb-16">
                    <p className="text-primary font-medium mb-3">
                        GET IN TOUCH
                    </p>

                    <h2 className="font-heading text-3xl md:text-5xl font-bold text-text-primary">
                        Let's Work Together
                    </h2>

                    <p className="text-text-secondary mt-4 max-w-xl mx-auto">
                        Have a project, an opportunity, or just want to
                        connect? I'd be happy to hear from you.
                    </p>
                </div>

                <div className="grid lg:grid-cols-2 gap-12">

                    {/* Left Side */}
                    <div className="space-y-8">

                        <div>
                            <h3 className="font-heading text-2xl font-bold text-text-primary mb-3">
                                Let's build something meaningful.
                            </h3>

                            <p className="text-text-secondary leading-relaxed">
                                I'm open to opportunities, freelance
                                projects, collaborations, and connecting
                                with people who enjoy building useful
                                digital products.
                            </p>
                        </div>

                        {/* Contact Details */}
                        <div className="space-y-5">

                            <a
                                href="mailto:retam.mondal.work@gmail.com"
                                className="flex items-center gap-4 group"
                            >
                                <div className="w-12 h-12 rounded-xl bg-primary/10 text-primary flex items-center justify-center">
                                    <Mail size={21} />
                                </div>

                                <div>
                                    <p className="text-sm text-text-secondary">
                                        Email
                                    </p>
                                    <p className="text-text-primary font-medium group-hover:text-primary transition-colors">
                                        retam.mondal.work@gmail.com
                                    </p>
                                </div>

                                <ArrowUpRight
                                    size={18}
                                    className="ml-auto text-text-secondary group-hover:text-primary"
                                />
                            </a>

                            <div className="flex items-center gap-4">
                                <div className="w-12 h-12 rounded-xl bg-primary/10 text-primary flex items-center justify-center">
                                    <MapPin size={21} />
                                </div>

                                <div>
                                    <p className="text-sm text-text-secondary">
                                        Location
                                    </p>
                                    <p className="text-text-primary font-medium">
                                        West Bengal, India
                                    </p>
                                </div>
                            </div>

                        </div>

                        {/* Social Links */}
                        <div>
                            <p className="text-text-secondary text-sm mb-4">
                                Find me on
                            </p>

                            <div className="flex gap-3">
                                <a
                                    href="https://github.com/Retammondal"
                                    target="_blank"
                                    rel="noreferrer"
                                    aria-label="GitHub"
                                    className="w-12 h-12 rounded-xl border border-border flex items-center justify-center text-text-secondary hover:text-primary hover:border-primary transition-all"
                                >
                                    <FaGithub size={21} />
                                </a>

                                {/* LinkedIn URL */}
                                <a
                                    href="www.linkedin.com/in/retam-mondal-work"
                                    target="_blank"
                                    rel="noreferrer"
                                    aria-label="LinkedIn"
                                    className="w-12 h-12 rounded-xl border border-border flex items-center justify-center text-text-secondary hover:text-primary hover:border-primary transition-all"
                                >
                                    <FaLinkedin size={21} />
                                </a>
                            </div>
                        </div>

                    </div>

                    {/* Right Side - Contact Form */}
                    <form className="bg-surface border border-border rounded-2xl p-6 md:p-8 space-y-5">

                        <div>
                            <label className="block text-sm text-text-primary mb-2">
                                Your Name
                            </label>
                            <input
                                type="text"
                                placeholder="Enter your name"
                                className="w-full bg-background border border-border rounded-xl px-4 py-3 text-text-primary placeholder:text-text-secondary focus:outline-none focus:border-primary transition-colors"
                            />
                        </div>

                        <div>
                            <label className="block text-sm text-text-primary mb-2">
                                Email Address
                            </label>
                            <input
                                type="email"
                                placeholder="Enter your email"
                                className="w-full bg-background border border-border rounded-xl px-4 py-3 text-text-primary placeholder:text-text-secondary focus:outline-none focus:border-primary transition-colors"
                            />
                        </div>

                        <div>
                            <label className="block text-sm text-text-primary mb-2">
                                Subject
                            </label>
                            <input
                                type="text"
                                placeholder="What is this about?"
                                className="w-full bg-background border border-border rounded-xl px-4 py-3 text-text-primary placeholder:text-text-secondary focus:outline-none focus:border-primary transition-colors"
                            />
                        </div>

                        <div>
                            <label className="block text-sm text-text-primary mb-2">
                                Message
                            </label>
                            <textarea
                                rows="5"
                                placeholder="Tell me about your project..."
                                className="w-full bg-background border border-border rounded-xl px-4 py-3 text-text-primary placeholder:text-text-secondary focus:outline-none focus:border-primary transition-colors resize-none"
                            />
                        </div>

                        <button
                            type="submit"
                            className="w-full flex items-center justify-center gap-2 bg-primary hover:bg-primary-hover text-slate-950 font-semibold py-3 rounded-xl transition-all"
                        >
                            Send Message
                            <Send size={18} />
                        </button>

                    </form>

                </div>
            </div>
        </section>
    );
}

export default Contact;
