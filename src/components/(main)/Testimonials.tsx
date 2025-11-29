import { Card, CardContent } from "@/components/ui/card";
import { Star } from "lucide-react";

const testimonials = [
    {
        name: "Priya Sharma",
        location: "Jayanagar",
        rating: 5,
        text: "Excellent service! The team was professional and thorough. Our termite problem was solved completely and they explained everything clearly.",
    },
    {
        name: "Rajesh Kumar",
        location: "Koramangala",
        rating: 5,
        text: "Very happy with the cockroach control service. They used safe, odorless products and the results were immediate. Highly recommend!",
    },
    {
        name: "Anjali Reddy",
        location: "Indiranagar",
        rating: 5,
        text: "Professional and reliable. The technicians were punctual, courteous, and did a fantastic job with mosquito control at our home.",
    },
    {
        name: "Karthik Rao",
        location: "Whitefield",
        rating: 5,
        text: "Best pest control service in Bengaluru! They handled our bedbug problem efficiently and the follow-up service was great.",
    },
    {
        name: "Deepa Nair",
        location: "HSR Layout",
        rating: 5,
        text: "Transparent pricing, excellent work, and great customer service. Will definitely use their services again for our office disinfection.",
    },
    {
        name: "Amit Patel",
        location: "Electronic City",
        rating: 5,
        text: "Fast response and effective rodent control. The team provided helpful prevention tips too. Very satisfied with their service!",
    },
];

const Testimonials = () => {
    return (
        <section id="testimonials" className="py-20">
            <div className="container mx-auto px-4">
                <div className="text-center mb-12">
                    <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
                        What Our Customers Say
                    </h2>
                    <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                        Join thousands of satisfied customers across Bengaluru who trust Super Nova Pest Control for their pest control needs.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {testimonials.map((testimonial, index) => (
                        <Card
                            key={index}
                            className="testimonial-card bg-card border-border"
                        >
                            <CardContent className="pt-6">
                                {/* Stars */}
                                <div className="flex gap-1 mb-4">
                                    {[...Array(testimonial.rating)].map((_, i) => (
                                        <Star key={i} className="h-5 w-5 fill-orange-500 text-orange-500" />
                                    ))}
                                </div>

                                {/* Review Text */}
                                <p className="text-muted-foreground mb-4">&quot;{testimonial.text}&quot;</p>

                                {/* Customer Info */}
                                <div>
                                    <p className="font-semibold text-foreground">{testimonial.name}</p>
                                    <p className="text-sm text-muted-foreground">{testimonial.location}</p>
                                </div>
                            </CardContent>
                        </Card>
                    ))}
                </div>

                {/* Aggregate Rating Display */}
                <div className="mt-12 text-center">
                    <div className="inline-flex items-center gap-2 px-6 py-3 bg-cyan-600/10 rounded-full">
                        <div className="flex">
                            {[...Array(5)].map((_, i) => (
                                <Star key={i} className="h-5 w-5 fill-orange-500 text-orange-500" />
                            ))}
                        </div>
                        <span className="font-semibold text-foreground">4.8/5</span>
                        <span className="text-muted-foreground">from 127+ reviews</span>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Testimonials;
