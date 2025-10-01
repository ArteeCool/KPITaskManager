import { Mail, Phone, MapPin } from "lucide-react";

const Footer = () => {
    return (
        <footer className="bg-card border-t border-border py-6">
            <div className="max-w-7xl mx-auto px-6">
                <div className="flex flex-col md:flex-row items-center justify-between gap-4">
                    <div className="text-sm text-muted-foreground">
                        © 2025 Task Manager. Всі права захищені.
                    </div>

                    <div className="flex items-center gap-6 text-sm text-muted-foreground">
                        <a
                            href="mailto:info@taskmanager.com"
                            className="flex items-center gap-2 hover:text-primary transition-colors"
                        >
                            <Mail className="w-4 h-4" />
                            <span>info@taskmanager.com</span>
                        </a>
                        <a
                            href="tel:+380123456789"
                            className="flex items-center gap-2 hover:text-primary transition-colors"
                        >
                            <Phone className="w-4 h-4" />
                            <span>+380 12 345 67 89</span>
                        </a>
                        <div className="flex items-center gap-2">
                            <MapPin className="w-4 h-4" />
                            <span>Київ, Україна</span>
                        </div>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
