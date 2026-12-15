
import { ArrowUp, Table, Table2 } from "lucide-react";

function Footer() {
    return (
        <footer className="border-t border-border bg-surface/50 px-6 py-8">

            <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">

                {/* Brand */}
                <div className="text-center md:text-left">
                    <a
                        href="#home"
                        className="font-heading text-xl font-bold text-text-primary"
                    >
                        Retam<span className="text-primary">.</span>
                    </a>

                    <p className="text-text-secondary text-sm mt-1">
                        Building ideas into digital experiences.
                    </p>
                </div>

                {/* Social Links */}
                <div className="flex items-center gap-4">
                    <a
                        href="https://github.com/Retammondal"
                        target="_blank"
                        rel="noreferrer"
                        aria-label="GitHub"
                        className="text-text-secondary hover:text-primary transition-colors"
                    >
                        <Table size={20} />
                    </a>

                    {/* Replace with your actual LinkedIn URL */}
                    <a
                        href="YOUR_LINKEDIN_URL"
                        target="_blank"
                        rel="noreferrer"
                        aria-label="LinkedIn"
                        className="text-text-secondary hover:text-primary transition-colors"
                    >
                        <Table2 size={20} />
                    </a>

                    <a
                        href="#home"
                        aria-label="Back to top"
                        className="w-10 h-10 rounded-lg bg-primary/10 text-primary flex items-center justify-center hover:bg-primary hover:text-slate-950 transition-all"
                    >
                        <ArrowUp size={19} />
                    </a>
                </div>

            </div>

            {/* Copyright */}
            <div className="max-w-6xl mx-auto border-t border-border mt-7 pt-6 text-center">
                <p className="text-text-secondary text-sm">
                    © {new Date().getFullYear()} Retam Mondal. All rights reserved.
                </p>
            </div>

        </footer>
    );
}

export default Footer;
