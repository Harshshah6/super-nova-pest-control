import { Button } from "@/components/ui/button";
import { Phone, CheckCircle } from "lucide-react";
import heroImage from "@/assets/hero-pest-control.png";
import Image from "next/image";
import Link from "next/link";

const Hero = () => {
    return (
        <section className="relative min-h-screen flex items-center pt-20 overflow-hidden">
            {/* Background Image with Overlay */}
            <div className="absolute inset-0 z-0">
                <Image
                    src={heroImage}
                    fill
                    alt="Professional pest control service"
                    className="w-full h-full object-cover"
                    loading="eager"
                />
                <div className="absolute inset-0 bg-linear-to-r from-background/95 via-background/90 to-background/70" />
            </div>

            {/* Content */}
            <div className="container mx-auto px-4 relative z-10">
                <div className="max-w-3xl">
                    <h1 className="text-4xl md:text-6xl font-bold text-foreground mb-6 hero-fade-in">
                        Super Nova Pest Control — Trusted Pest Control in Bengaluru
                    </h1>
                    <p className="text-lg md:text-xl text-muted-foreground mb-8 hero-fade-in-delay">
                        Fast, safe, eco-friendly pest control for homes and businesses in Bengaluru.
                        Licensed technicians you can trust.
                    </p>

                    {/* CTA Buttons */}
                    <div className="flex flex-col sm:flex-row gap-4 mb-12 hero-fade-in-delay">
                        <Link href="tel:+91XXXXXXXXXX">
                            <Button size="lg" className="bg-orange-600 hover:bg-orange-600/90 w-full sm:w-auto">
                                <Phone className="mr-2 h-5 w-5" />
                                Call Super Nova
                            </Button>
                        </Link>
                        <Link
                            href="https://wa.me/91XXXXXXXXXX?text=Hi"
                            target="_blank"
                            rel="noopener noreferrer"
                        >
                            <Button size="lg" className="bg-cyan-600 hover:bg-cyan-600/90 w-full sm:w-auto">
                                WhatsApp Us
                            </Button>
                        </Link>
                    </div>

                    {/* Trust Indicators */}
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 hero-fade-in-delay">
                        <div className="flex items-start gap-3">
                            <CheckCircle className="h-6 w-6 text-cyan-600 shrink-0 mt-1" />
                            <div>
                                <h3 className="font-semibold text-foreground">Licensed Technicians</h3>
                                <p className="text-sm text-muted-foreground">Certified professionals</p>
                            </div>
                        </div>
                        <div className="flex items-start gap-3">
                            <CheckCircle className="h-6 w-6 text-cyan-600 shrink-0 mt-1" />
                            <div>
                                <h3 className="font-semibold text-foreground">All Bengaluru Areas</h3>
                                <p className="text-sm text-muted-foreground">Jayanagar, Koramangala, Indiranagar & more</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Hero;
