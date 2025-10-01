import { useState } from "react";
import { BookmarkCheck, Menu, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import Links from "./Links";

const Header = () => {
    const [isHambMenuOpen, setIsHambMenuOpen] = useState(false);

    return (
        <section className="sticky top-0 z-50 p-3 bg-background border-b border-border text-foreground">
            <div className="mx-auto max-w-7xl flex items-center justify-between">
                <div>
                    <BookmarkCheck className="inline-block w-12 h-12" />
                    <span className="text-3xl font-bold align-middle">
                        Task Manager
                    </span>
                </div>
                <nav className="hidden md:inline-block">
                    <Links />
                </nav>
                <div className="md:hidden">
                    <Menu
                        onClick={() => setIsHambMenuOpen(!isHambMenuOpen)}
                        className="p-2 rounded-md text-gray-300 hover:text-white w-12 h-12 select-none cursor-pointer"
                    />
                </div>
                <AnimatePresence>
                    {isHambMenuOpen && (
                        <motion.div
                            initial={{ x: "200%" }}
                            animate={{ x: 0 }}
                            exit={{ x: "100%" }}
                            transition={{
                                type: "easeInOut",
                            }}
                            className="fixed top-0 left-0 w-full h-full bg-background z-[100]"
                        >
                            <div className="relative w-full h-full flex items-center justify-center">
                                <X
                                    onClick={() => setIsHambMenuOpen(false)}
                                    className="absolute top-5 right-5 w-8 h-8 select-none cursor-pointer"
                                />
                                <nav className="flex flex-col items-center justify-center space-y-6">
                                    <Links />
                                </nav>
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>
        </section>
    );
};

export default Header;
