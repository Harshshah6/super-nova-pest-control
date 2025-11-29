import { MapPin, Phone, Mail, Clock } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const About = () => {
    return (
        <section id="about" className="py-20">
            <div className="container mx-auto px-4">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
                    {/* About Content */}
                    <div>
                        <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">
                            About Super Nova Pest Control
                        </h2>
                        <p className="text-lg text-muted-foreground mb-6">
                            Super Nova Pest Control is your trusted partner for comprehensive pest control solutions. Our team of licensed and certified technicians use the latest eco-friendly techniques to protect your home or business.
                        </p>
                        <p className="text-lg text-muted-foreground mb-6">
                            We pride ourselves on our commitment to customer satisfaction, transparent pricing, and guaranteed results. Every service comes with a warranty and our emergency response team is available when you need us most.
                        </p>

                        <div className="bg-cyan-600/5 border border-cyan-600/20 rounded-lg p-6">
                            <h3 className="font-semibold text-foreground mb-2">Our Guarantee</h3>
                            <p className="text-muted-foreground">
                                All treatments come with a 30-day service warranty. If pests return within the warranty period, we&apos;ll re-treat at no extra cost. We also provide GST invoices for all services.
                            </p>
                        </div>
                    </div>

                    {/* Contact Info Card */}
                    <div className="lg:sticky lg:top-24">
                        <Card className="service-card border-cyan-600/20">
                            <CardHeader>
                                <CardTitle className="text-2xl">Visit Our Shop</CardTitle>
                            </CardHeader>
                            <CardContent className="space-y-6">
                                <div className="space-y-4">
                                    <div className="flex items-start gap-3">
                                        <MapPin className="h-5 w-5 text-cyan-600 shrink-0 mt-1" />
                                        <div>
                                            <p className="font-medium text-foreground">Address</p>
                                            <p className="text-muted-foreground">
                                                123 MG Road<br />
                                                Bengaluru, Karnataka 560001<br />
                                                India
                                            </p>
                                            <a
                                                href="https://maps.google.com/?q=12.9716,77.5946"
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="text-cyan-600 hover:underline text-sm mt-1 inline-block"
                                            >
                                                Get Directions →
                                            </a>
                                        </div>
                                    </div>

                                    <div className="flex items-start gap-3">
                                        <Phone className="h-5 w-5 text-cyan-600 shrink-0 mt-1" />
                                        <div>
                                            <p className="font-medium text-foreground">Phone</p>
                                            <a href="tel:+91XXXXXXXXXX" className="text-muted-foreground hover:text-cyan-600 transition-colors">
                                                +91-XXXXXXXXXX
                                            </a>
                                        </div>
                                    </div>

                                    <div className="flex items-start gap-3">
                                        <MessageSquare className="h-5 w-5 text-cyan-600 shrink-0 mt-1" />
                                        <div>
                                            <p className="font-medium text-foreground">WhatsApp</p>
                                            <a
                                                href="https://wa.me/91XXXXXXXXXX"
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="text-muted-foreground hover:text-cyan-600 transition-colors"
                                            >
                                                +91-XXXXXXXXXX
                                            </a>
                                        </div>
                                    </div>

                                    <div className="flex items-start gap-3">
                                        <Mail className="h-5 w-5 text-cyan-600 shrink-0 mt-1" />
                                        <div>
                                            <p className="font-medium text-foreground">Email</p>
                                            <a href="mailto:info@snpc.com" className="text-muted-foreground hover:text-cyan-600 transition-colors">
                                                info@snpc.com
                                            </a>
                                        </div>
                                    </div>

                                    <div className="flex items-start gap-3">
                                        <Clock className="h-5 w-5 text-cyan-600 shrink-0 mt-1" />
                                        <div>
                                            <p className="font-medium text-foreground">Opening Hours</p>
                                            <p className="text-muted-foreground">
                                                Monday - Saturday<br />
                                                9:00 AM - 7:00 PM<br />
                                                <span className="text-sm text-orange-500">Emergency service available 24/7</span>
                                            </p>
                                        </div>
                                    </div>
                                </div>

                                {/* Map Embed */}
                                <div className="mt-6">
                                    <h4 className="font-medium text-foreground mb-3">Find Us</h4>
                                    <div className="rounded-lg overflow-hidden border border-border">
                                        <iframe
                                            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3887.948047676736!2d77.59456731482237!3d12.971598990853897!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTLCsDU4JzE3LjgiTiA3N8KwMzUnNDYuOSJF!5e0!3m2!1sen!2sin!4v1234567890"
                                            width="100%"
                                            height="250"
                                            style={{ border: 0 }}
                                            allowFullScreen
                                            loading="lazy"
                                            referrerPolicy="no-referrer-when-downgrade"
                                            title="Super Nova Pest Control location map"
                                        />
                                    </div>
                                    <p className="text-xs text-muted-foreground mt-2">
                                        Replace the iframe src with your actual Google Maps embed code
                                    </p>
                                </div>
                            </CardContent>
                        </Card>
                    </div>
                </div>
            </div>
        </section>
    );
};

// Missing import
import { MessageSquare } from "lucide-react";

export default About;
