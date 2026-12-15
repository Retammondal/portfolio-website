import { Sun, Moon, Menu, X } from "lucide-react";
import { useEffect, useState } from "react";

function Navbar() {
    const [isMenuOpen, setIsMenuOpen] = useState(false);        // Mobile menu
    const [currentTheme, setCurrentTheme] = useState(
        JSON.parse(localStorage.getItem("currentTheme")) || 
        'dark'
    );

    function toggleTheme(){
        setCurrentTheme(prev=>(prev==='light' ? 'dark' : 'light'));
        // document.documentElement.setAttribute('data-theme', currentTheme)
    }
    useEffect (()=>{
        document.documentElement.setAttribute('data-theme', currentTheme)
        localStorage.setItem("currentTheme", JSON.stringify(currentTheme))
    }, [currentTheme])

    return (
        <header className="fixed top-0 left-0 w-full z-50 border-b border-border bg-background/80 backdrop-blur-lg">

            <nav className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">

                {/* Logo */}
                <a href="#home" className="font-heading text-2xl font-bold">
                    RETAM<span className="text-primary">.</span>
                </a>

                {/* Desktop Navigation */}
                <div className="hidden md:flex items-center gap-8">

                    <a href="#home">Home</a>
                    <a href="#about">About</a>
                    <a href="#skills">Skills</a>
                    <a href="#projects">Projects</a>
                    <a href="#contact">Contact</a>

                </div>

                {/* Actions */}
                <div className="flex items-center gap-4">

                    <button aria-label="Toggle theme" onClick={toggleTheme}>
                        {
                            currentTheme == 'dark' ?
                            <Sun size={20} /> :
                            <Moon size={20} /> 
                        }
                    </button>

                    <button
                        className="md:hidden"
                        aria-label="Open navigation"
                        onClick={() => setIsMenuOpen(!isMenuOpen)}
                    >
                        {isMenuOpen 
                            ? <X size={24}/>
                            : <Menu size={24}/>
                        }
                    </button>
                </div>
            </nav>
                {isMenuOpen && (
                    <div className="absolute top-20 left-0 w-full md:hidden bg-surface border-b border-border p-6">
                        <div className="flex flex-col gap-6">
                            <a href="#home">Home</a>
                            <a href="#about">About</a>
                            <a href="#skills">Skills</a>
                            <a href="#projects">Projects</a>
                            <a href="#contact">Contact</a>
                        </div>
                    </div>
                )}
        </header>
    );
}

export default Navbar