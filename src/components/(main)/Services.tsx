import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Shield, Bug, Rat, Droplets, Bed, Sparkles } from "lucide-react";

const services = [
    {
        icon: Shield,
        title: "Anti Termite Treatment",
        description: "Pre & post-construction termite control with advanced baiting systems and soil treatment.",
        duration: "3-4 hours",
        safety: "Eco-friendly chemicals, safe for children & pets",
    },
    {
        icon: Sparkles,
        title: "Household Disinfestation",
        description: "Complete sanitization service using hospital-grade disinfectants for homes & offices.",
        duration: "2-3 hours",
        safety: "EPA-approved disinfectants, safe for all surfaces",
    },
    {
        icon: Rat,
        title: "Rodent Control",
        description: "Humane trapping, exclusion techniques, and sanitation guidance to prevent re-infestation.",
        duration: "2-3 hours",
        safety: "Child-safe traps, no harmful poisons",
    },
    {
        icon: Bug,
        title: "Wood Borer / Cockroaches",
        description: "Complete elimination for wood borers and cockroaches using advanced treatment methods.",
        duration: "1-2 hours",
        safety: "Odorless treatment, no need to vacate premises",
    },
    {
        icon: Droplets,
        title: "Mosquito / Flies Control",
        description: "Larviciding, fogging, and water management for long-term mosquito and fly prevention.",
        duration: "1-2 hours",
        safety: "WHO-approved chemicals, safe application",
    },
    {
        icon: Bug,
        title: "Spider Control",
        description: "Effective spider removal and prevention for residential and commercial properties.",
        duration: "1-2 hours",
        safety: "Safe treatment methods for indoor and outdoor areas",
    },
    {
        icon: Sparkles,
        title: "Garden Pest Control",
        description: "Protect your garden and outdoor spaces from harmful pests with eco-friendly solutions.",
        duration: "2-3 hours",
        safety: "Plant-safe and environmentally friendly methods",
    },
    {
        icon: Bug,
        title: "Carpets, Beetles & Moths Control",
        description: "Specialized treatment for carpet beetles, moths, and fabric-damaging pests.",
        duration: "2-3 hours",
        safety: "Safe for fabrics and home textiles",
    },
    {
        icon: Bed,
        title: "Bed Bugs",
        description: "Heat treatment & chemical options to completely eliminate bedbugs from mattresses & furniture.",
        duration: "3-5 hours",
        safety: "Steam cleaning available, chemical-free options",
    },
];

const Services = () => {
    return (
        <section id="services" className="py-20 bg-secondary/50">
            <div className="container mx-auto px-4">
                <div className="text-center mb-12">
                    <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
                        Our Services
                    </h2>
                    <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                        Comprehensive pest control solutions tailored to your needs. All services include a warranty.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {services.map((service, index) => (
                        <Card
                            key={index}
                            className="service-card bg-card hover:border-cyan-600"
                            style={{ animationDelay: `${index * 0.1}s` }}
                        >
                            <CardHeader>
                                <div className="w-12 h-12 rounded-lg bg-cyan-600/10 flex items-center justify-center mb-4">
                                    <service.icon className="h-6 w-6 text-cyan-600" />
                                </div>
                                <CardTitle className="text-xl">{service.title}</CardTitle>
                                <CardDescription className="text-base">{service.description}</CardDescription>
                            </CardHeader>
                            <CardContent>
                                <div className="space-y-2 text-sm">
                                    <p className="text-muted-foreground">
                                        <span className="font-medium text-foreground">Duration:</span> {service.duration}
                                    </p>
                                    <p className="text-muted-foreground">
                                        <span className="font-medium text-foreground">Safety:</span> {service.safety}
                                    </p>
                                </div>
                            </CardContent>
                        </Card>
                    ))}
                </div>

                <div className="mt-12 text-center">
                    <p className="text-muted-foreground mb-4">
                        All services include free inspection • 30-day guarantee • Emergency service available
                    </p>
                </div>
            </div>
        </section>
    );
};

export default Services;
