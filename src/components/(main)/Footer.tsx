import { MapPin, Phone, Mail, Clock } from "lucide-react";

const Footer = () => {
    const currentYear = new Date().getFullYear();

    return (
        <footer className="bg-secondary text-secondary-foreground border-t">
            <div className="container mx-auto px-4 py-12">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
                    {/* Company Info */}
                    <div>
                        <h3 className="text-2xl font-bold mb-4">Super Nova Pest Control</h3>
                        <p className="text-secondary-foreground/80 mb-4">
                            Trusted pest control services in Bengaluru for over 15 years. Licensed, certified, and committed to your satisfaction.
                        </p>
                        <div className="flex gap-2">
                            <span className="px-3 py-1 bg-secondary-foreground/10 rounded-full text-sm">
                                Licensed
                            </span>
                            <span className="px-3 py-1 bg-secondary-foreground/10 rounded-full text-sm">
                                Certified
                            </span>
                            <span className="px-3 py-1 bg-secondary-foreground/10 rounded-full text-sm">
                                Insured
                            </span>
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h4 className="text-lg font-semibold mb-4">Quick Links</h4>
                        <ul className="space-y-2">
                            <li>
                                <a href="#services" className="text-secondary-foreground/80 hover:text-secondary-foreground transition-colors">
                                    Our Services
                                </a>
                            </li>
                            <li>
                                <a href="#about" className="text-secondary-foreground/80 hover:text-secondary-foreground transition-colors">
                                    About Us
                                </a>
                            </li>
                            <li>
                                <a href="#testimonials" className="text-secondary-foreground/80 hover:text-secondary-foreground transition-colors">
                                    Testimonials
                                </a>
                            </li>
                            <li>
                                <a href="#faq" className="text-secondary-foreground/80 hover:text-secondary-foreground transition-colors">
                                    FAQ
                                </a>
                            </li>
                            <li>
                                <a href="#contact" className="text-secondary-foreground/80 hover:text-secondary-foreground transition-colors">
                                    Contact
                                </a>
                            </li>
                        </ul>
                    </div>

                    {/* Contact Info */}
                    <div>
                        <h4 className="text-lg font-semibold mb-4">Contact Us</h4>
                        <div className="space-y-3">
                            <div className="flex items-start gap-2">
                                <MapPin className="h-5 w-5 shrink-0 mt-0.5" />
                                <p className="text-secondary-foreground/80 text-sm">
                                    123 MG Road<br />
                                    Bengaluru, Karnataka 560001
                                </p>
                            </div>
                            <div className="flex items-center gap-2">
                                <Phone className="h-5 w-5 shrink-0" />
                                <a href="tel:+91XXXXXXXXXX" className="text-secondary-foreground/80 hover:text-secondary-foreground text-sm">
                                    +91-XXXXXXXXXX
                                </a>
                            </div>
                            <div className="flex items-center gap-2">
                                <Mail className="h-5 w-5 shrink-0" />
                                <a href="mailto:info@snpc.com" className="text-secondary-foreground/80 hover:text-secondary-foreground text-sm">
                                    info@snpc.com
                                </a>
                            </div>
                            <div className="flex items-start gap-2">
                                <Clock className="h-5 w-5 shrink-0 mt-0.5" />
                                <p className="text-secondary-foreground/80 text-sm">
                                    Mon-Sat: 9:00 AM - 7:00 PM<br />
                                    Emergency: 24/7
                                </p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Bottom Bar */}
                <div className="border-t border-secondary-foreground/20 pt-8">
                    <div className="flex flex-col md:flex-row justify-between items-center gap-4">
                        <p className="text-secondary-foreground/80 text-sm text-center md:text-left">
                            © {currentYear} Super Nova Pest Control. All rights reserved.
                        </p>
                        <div className="flex gap-4 text-sm">
                            <a href="#" className="text-secondary-foreground/80 hover:text-secondary-foreground transition-colors">
                                Privacy Policy
                            </a>
                            <span className="text-secondary-foreground/40">|</span>
                            <a href="#" className="text-secondary-foreground/80 hover:text-secondary-foreground transition-colors">
                                Terms of Service
                            </a>
                        </div>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
