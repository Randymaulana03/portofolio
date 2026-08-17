import { ArrowUpRight, X } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";

const links = [
    { label: "Work", href: "#work" },
    { label: "About", href: "#about" },
    { label: "Toolkit", href: "#toolkit" },
    { label: "Contact", href: "#contact" },
];

function Navbar() {
    const [menuOpen, setMenuOpen] = useState(false);

    const closeMenu = () => setMenuOpen(false);

    return (
        <header className="fixed inset-x-0 top-0 z-50 bg-bg">
            <nav className="relative mx-auto flex max-w-7xl items-center justify-between px-6 py-6 lg:px-10">
                {/* Logo */}
                <a
                    href="#home"
                    onClick={closeMenu}
                    className="relative z-10 text-sm font-semibold tracking-[0.2em] text-text transition-colors hover:text-accent"
                >
                    RANDY<span className="text-accent">.</span>
                </a>

                {/* Desktop navigation */}
                <div className="hidden items-center gap-8 md:flex">
                    {/* Filter 'Contact' agar tidak tampil ganda di desktop */}
                    {links
                        .filter((link) => link.label !== "Contact")
                        .map((link) => (
                            <a
                                key={link.href}
                                href={link.href}
                                className="text-sm text-muted transition-colors hover:text-text"
                            >
                                {link.label}
                            </a>
                        ))}

                    <a
                        href="#contact"
                        className="group flex items-center gap-1 text-sm text-muted transition-colors hover:text-accent"
                    >
                        Contact
                        <ArrowUpRight
                            size={14}
                            className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                        />
                    </a>
                </div>

                {/* Mobile menu button */}
                <button
                    type="button"
                    onClick={() => setMenuOpen(!menuOpen)}
                    aria-label={menuOpen ? "Close menu" : "Open menu"}
                    aria-expanded={menuOpen}
                    className="relative z-10 text-xs uppercase tracking-[0.2em] text-muted transition-colors hover:text-accent md:hidden"
                >
                    {menuOpen ? (
                        <span className="flex items-center gap-2">
                            Close
                            <X size={16} />
                        </span>
                    ) : (
                        "Menu"
                    )}
                </button>

                {/* Mobile menu */}
                <AnimatePresence>
                    {menuOpen && (
                        <motion.div
                            initial={{ opacity: 0, y: -12 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -12 }}
                            transition={{ duration: 0.25, ease: "easeOut" }}
                            className="absolute inset-x-0 top-full border-t border-white/10 bg-bg md:hidden"
                        >
                            <div className="flex flex-col px-6 py-8">
                                {/* Di mobile, seluruh array `links` (termasuk Contact) tetap dirender */}
                                {links.map((link, index) => (
                                    <motion.a
                                        key={link.href}
                                        href={link.href}
                                        onClick={closeMenu}
                                        initial={{ opacity: 0, x: -15 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        exit={{ opacity: 0, x: -10 }}
                                        transition={{
                                            duration: 0.25,
                                            delay: index * 0.05,
                                            ease: "easeOut",
                                        }}
                                        className="flex items-center justify-between border-b border-white/10 py-5 text-2xl font-medium tracking-[-0.02em] text-text transition-colors hover:text-accent"
                                    >
                                        <span>
                                            <span className="mr-4 text-xs tracking-[0.2em] text-accent">
                                                0{index + 1}
                                            </span>

                                            {link.label}
                                        </span>

                                        <ArrowUpRight size={20} />
                                    </motion.a>
                                ))}
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>
            </nav>
        </header>
    );
}

export default Navbar;