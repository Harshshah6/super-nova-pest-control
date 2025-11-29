import { MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";

const WhatsAppFloat = () => {
    return (
        <a
            href="https://wa.me/91XXXXXXXXXX?text=Hi%2C%20I%27d%20like%20to%20know%20more%20about%20your%20pest%20control%20services"
            target="_blank"
            rel="noopener noreferrer"
            className="fixed bottom-6 right-6 z-50 hover:scale-105 transition duration-300 cursor-pointer"
            aria-label="Chat on WhatsApp"
        >
            <Button
                size="lg"
                className="rounded-full h-14 w-14 p-0 bg-[#25D366] hover:bg-[#20BA5A] shadow-lg hover:shadow-xl transition-all"
            >
                <MessageCircle className="h-7 w-7" />
            </Button>
        </a>
    );
};

export default WhatsAppFloat;
