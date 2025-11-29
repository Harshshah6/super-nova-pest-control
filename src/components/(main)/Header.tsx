'use client';
import { useState } from "react";
import { Menu, X, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import Link from "next/link";

const Header = () => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    const scrollToSection = (id: string) => {
        setIsMenuOpen(false);
        const element = document.getElementById(id);
        if (element) {
            element.scrollIntoView({ behavior: "smooth" });
        }
    };

    return (
        <header className="fixed top-0 left-0 right-0 z-50 bg-background/95 backdrop-blur-sm border-b border-border">
            <nav className="container mx-auto px-4 py-4">
                <div className="flex items-center justify-between">
                    {/* Logo */}
                    <Link prefetch={false} href="/" className="text-2xl font-bold text-cyan-600 hover:opacity-80 transition-opacity">
                        SNPC
                    </Link>

                    {/* Desktop Navigation */}
                    <div className="hidden md:flex items-center gap-8">
                        <button onClick={() => scrollToSection("services")} className="cursor-pointer text-foreground hover:text-cyan-600 transition-colors">
                            Services
                        </button>
                        <button onClick={() => scrollToSection("about")} className="cursor-pointer text-foreground hover:text-cyan-600 transition-colors">
                            About
                        </button>
                        <button onClick={() => scrollToSection("testimonials")} className="cursor-pointer text-foreground hover:text-cyan-600 transition-colors">
                            Testimonials
                        </button>
                        <button onClick={() => scrollToSection("faq")} className="cursor-pointer text-foreground hover:text-cyan-600 transition-colors">
                            FAQ
                        </button>
                        <button onClick={() => scrollToSection("contact")} className="cursor-pointer text-foreground hover:text-cyan-600 transition-colors">
                            Contact
                        </button>
                    </div>
                    <Link prefetch={false} href="tel:+91XXXXXXXXXX">
                        <Button className="hidden md:flex cursor-pointer bg-orange-600 hover:bg-orange-600/90">
                            <Phone className="mr-2 h-4 w-4" />
                            Call Now
                        </Button>
                    </Link>

                    {/* Mobile Menu Button */}
                    <button
                        onClick={() => setIsMenuOpen(!isMenuOpen)}
                        className="md:hidden p-2 hover:bg-secondary rounded-lg transition-colors"
                        aria-label="Toggle menu"
                    >
                        {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
                    </button>
                </div>

                {/* Mobile Navigation */}
                {isMenuOpen && (
                    <div className="md:hidden mt-4 py-4 border-t border-border animate-fade-in-up">
                        <div className="flex flex-col gap-4">
                            <button onClick={() => scrollToSection("services")} className="text-left py-2 hover:text-primary transition-colors">
                                Services
                            </button>
                            <button onClick={() => scrollToSection("about")} className="text-left py-2 hover:text-primary transition-colors">
                                About
                            </button>
                            <button onClick={() => scrollToSection("testimonials")} className="text-left py-2 hover:text-primary transition-colors">
                                Testimonials
                            </button>
                            <button onClick={() => scrollToSection("faq")} className="text-left py-2 hover:text-primary transition-colors">
                                FAQ
                            </button>
                            <button onClick={() => scrollToSection("contact")} className="text-left py-2 hover:text-primary transition-colors">
                                Contact
                            </button>
                            <Link prefetch={false} href="tel:+91XXXXXXXXXX" className="block">
                                <Button className="w-full cursor-pointer bg-orange-600 hover:bg-orange-600/90">
                                    <Phone className="mr-2 h-4 w-4" />
                                    Call Now
                                </Button>
                            </Link>
                        </div>
                    </div>
                )}
            </nav>
        </header>
    );
};

export default Header;
