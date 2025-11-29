import {
    Accordion,
    AccordionContent,
    AccordionItem,
    AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
    {
        question: "Are your pest control treatments safe for children and pets?",
        answer: "Yes, absolutely. We use eco-friendly, low-toxicity products that are safe for children and pets when applied correctly. For most treatments, you can stay in your home during and immediately after the service. We always provide specific safety instructions for each treatment type.",
    },
    {
        question: "How long does a typical pest control treatment take?",
        answer: "Treatment duration varies by service type. Most residential treatments take 1-3 hours. Termite treatments may take 3-4 hours, while simple cockroach control can be completed in 1-2 hours. We'll provide a time estimate during your free inspection.",
    },
    {
        question: "Do you offer a guarantee or warranty on your services?",
        answer: "Yes! All our services come with a 30-day service warranty. If pests return within the warranty period, we'll re-treat at no additional cost. Extended warranties are available for certain services like termite treatment.",
    },
    {
        question: "What payment methods do you accept?",
        answer: "We accept cash, UPI (Google Pay, PhonePe, Paytm), bank transfer, and all major credit/debit cards. We provide GST invoices for all services.",
    },
    {
        question: "How quickly can you come for an emergency service?",
        answer: "We offer same-day service for emergencies. Our team is available 24/7 for urgent situations. Call us immediately for emergency pest control needs, and we'll prioritize your case.",
    },
    {
        question: "Do I need to leave my home during the treatment?",
        answer: "For most treatments, you don't need to vacate. However, for certain services like intensive fumigation or bedbug heat treatment, we may recommend leaving for a few hours. We'll advise you during the inspection.",
    },
    {
        question: "How often should I schedule pest control treatments?",
        answer: "For general pest prevention, we recommend quarterly treatments. However, this varies based on your specific situation. After the initial treatment, we'll create a customized maintenance schedule for your property.",
    },
    {
        question: "What areas of Bengaluru do you serve?",
        answer: "We serve all areas of Bengaluru including Jayanagar, Koramangala, Indiranagar, Whitefield, HSR Layout, Electronic City, Marathahalli, BTM Layout, and surrounding areas. Contact us to confirm service in your specific location.",
    },
];

const FAQ = () => {
    return (
        <section id="faq" className="py-20 bg-secondary/50">
            <div className="container mx-auto px-4">
                <div className="max-w-3xl mx-auto">
                    <div className="text-center mb-12">
                        <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
                            Frequently Asked Questions
                        </h2>
                        <p className="text-lg text-muted-foreground">
                            Got questions? We&apos;ve got answers. Can&apos;t find what you&apos;re looking for? Contact us directly.
                        </p>
                    </div>

                    <Accordion type="single" collapsible className="space-y-4">
                        {faqs.map((faq, index) => (
                            <AccordionItem
                                key={index}
                                value={`item-${index}`}
                                className="bg-card border border-border rounded-lg px-6 data-[state=open]:border-cyan-600"
                            >
                                <AccordionTrigger className="text-left hover:no-underline">
                                    <span className="font-semibold text-foreground pr-4">{faq.question}</span>
                                </AccordionTrigger>
                                <AccordionContent className="text-muted-foreground">
                                    {faq.answer}
                                </AccordionContent>
                            </AccordionItem>
                        ))}
                    </Accordion>

                    <div className="mt-12 text-center">
                        <p className="text-muted-foreground mb-4">
                            Still have questions? We&apos;re here to help!
                        </p>
                        <a href="tel:+91XXXXXXXXXX" className="text-primary hover:underline font-medium">
                            Call us at +91-XXXXXXXXXX
                        </a>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default FAQ;
