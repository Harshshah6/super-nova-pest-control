"use client";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Phone, Mail, MessageSquare, CheckCircle } from "lucide-react";
import { toast } from "sonner";

const ContactForm = () => {
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [isSuccess, setIsSuccess] = useState(false);

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setIsSubmitting(true);

        // Simulate form submission
        await new Promise(resolve => setTimeout(resolve, 1500));

        setIsSuccess(true);
        setIsSubmitting(false);

        toast.success("Message Sent! We'll get back to you within 24 hours.");

        // Reset form after 3 seconds
        setTimeout(() => {
            setIsSuccess(false);
            (e.target as HTMLFormElement).reset();
        }, 3000);
    };

    return (
        <section id="contact" className="py-20 bg-secondary/50">
            <div className="container mx-auto px-4">
                <div className="max-w-4xl mx-auto">
                    <div className="text-center mb-12">
                        <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
                            Get In Touch
                        </h2>
                        <p className="text-lg text-muted-foreground">
                            Request a free quote or schedule an inspection. We respond within 2 hours during business hours.
                        </p>
                    </div>

                    {/* Quick Contact Options */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-12">
                        <a
                            href="tel:+91XXXXXXXXXX"
                            className="flex items-center gap-3 p-4 bg-card rounded-lg border border-border hover:border-cyan-600 transition-colors"
                        >
                            <div className="w-10 h-10 rounded-full bg-cyan-600/10 flex items-center justify-center">
                                <Phone className="h-5 w-5 text-cyan-600" />
                            </div>
                            <div>
                                <p className="font-medium text-foreground">Call Us</p>
                                <p className="text-sm text-muted-foreground">+91-XXXXXXXXXX</p>
                            </div>
                        </a>

                        <a
                            href="https://wa.me/91XXXXXXXXXX"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-center gap-3 p-4 bg-card rounded-lg border border-border hover:border-cyan-600 transition-colors"
                        >
                            <div className="w-10 h-10 rounded-full bg-cyan-600/10 flex items-center justify-center">
                                <MessageSquare className="h-5 w-5 text-cyan-600" />
                            </div>
                            <div>
                                <p className="font-medium text-foreground">WhatsApp</p>
                                <p className="text-sm text-muted-foreground">Chat with us</p>
                            </div>
                        </a>

                        <a
                            href="mailto:info@snpc.com"
                            className="flex items-center gap-3 p-4 bg-card rounded-lg border border-border hover:border-cyan-600 transition-colors"
                        >
                            <div className="w-10 h-10 rounded-full bg-cyan-600/10 flex items-center justify-center">
                                <Mail className="h-5 w-5 text-cyan-600" />
                            </div>
                            <div>
                                <p className="font-medium text-foreground">Email</p>
                                <p className="text-sm text-muted-foreground">info@snpc.com</p>
                            </div>
                        </a>
                    </div>

                    {/* Contact Form */}
                    <div className="bg-card rounded-lg p-6 md:p-8 border border-border">
                        {isSuccess ? (
                            <div className="text-center py-12">
                                <CheckCircle className="h-16 w-16 text-cyan-600 mx-auto mb-4" />
                                <h3 className="text-2xl font-bold text-foreground mb-2">Thank You!</h3>
                                <p className="text-muted-foreground">
                                    Your message has been received. We&apos;ll contact you shortly.
                                </p>
                            </div>
                        ) : (
                            <form onSubmit={handleSubmit} className="space-y-6">
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <div className="space-y-2">
                                        <Label htmlFor="name">Full Name *</Label>
                                        <Input
                                            id="name"
                                            name="name"
                                            required
                                            placeholder="Your name"
                                            className="floating-input"
                                        />
                                    </div>

                                    <div className="space-y-2">
                                        <Label htmlFor="phone">Phone Number *</Label>
                                        <Input
                                            id="phone"
                                            name="phone"
                                            type="tel"
                                            required
                                            placeholder="+91-XXXXXXXXXX"
                                            className="floating-input"
                                        />
                                    </div>
                                </div>

                                <div className="space-y-2">
                                    <Label htmlFor="email">Email Address *</Label>
                                    <Input
                                        id="email"
                                        name="email"
                                        type="email"
                                        required
                                        placeholder="your.email@example.com"
                                        className="floating-input"
                                    />
                                </div>

                                <div className="space-y-2">
                                    <Label htmlFor="message">Message *</Label>
                                    <Textarea
                                        id="message"
                                        name="message"
                                        required
                                        placeholder="Tell us about your pest problem..."
                                        className="min-h-32 floating-input"
                                    />
                                </div>

                                <Button
                                    type="submit"
                                    className="w-full cta-button bg-cyan-600 hover:bg-cyan-600/90"
                                    disabled={isSubmitting}
                                >
                                    {isSubmitting ? "Sending..." : "Send Message"}
                                </Button>

                                <p className="text-xs text-muted-foreground text-center">
                                    By submitting this form, you agree to be contacted by Super Nova Pest Control regarding your inquiry.
                                </p>
                            </form>
                        )}
                    </div>

                </div>
            </div>
        </section>
    );
};

export default ContactForm;
