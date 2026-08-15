import { ArrowUpRight } from "lucide-react";
import { motion } from "framer-motion";

function Contact() {
    return (
        <section id="contact" className="relative py-32 lg:py-40">
            <div className="mx-auto w-full max-w-7xl px-6 lg:px-10">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.3 }}
                    transition={{ duration: 0.7, ease: "easeOut" }}
                    // className="border-t border-white/10 pt-16 lg:pt-20"
                >
                    <div className="grid gap-12 lg:grid-cols-[1fr_auto] lg:items-end">
                        <div>
                            <p className="mb-5 text-xs font-medium uppercase tracking-[0.35em] text-accent sm:text-sm">
                                Get in touch
                            </p>

                            <h2 className="max-w-4xl text-5xl font-semibold leading-[0.95] tracking-tighter text-text sm:text-6xl lg:text-8xl">
                                Let's build
                                <br />
                                something
                                <span className="text-accent">.</span>
                            </h2>

                            <p className="mt-8 max-w-xl text-base leading-relaxed text-muted sm:text-lg">
                                Have an idea, project, or just want to talk
                                about technology? Feel free to reach out.
                            </p>
                        </div>

                        <a
                            href="mailto:randyymaulana.tkj1@gmail.com"
                            className="group inline-flex w-fit items-center gap-3 border-b border-accent pb-2 text-base font-medium text-text transition-colors hover:text-accent sm:text-lg"
                        >
                            randyymaulana.tkj1@gmail.com
                            <ArrowUpRight
                                size={19}
                                className="transition-transform group-hover:-translate-y-1 group-hover:translate-x-1"
                            />
                        </a>
                    </div>
                </motion.div>

                {/* Footer */}
                <footer className="mt-32 border-t border-white/10 pt-8">
                    <div className="flex flex-col gap-6 text-xs uppercase tracking-[0.16em] text-muted sm:flex-row sm:items-center sm:justify-between">
                        <p>
                            © {new Date().getFullYear()} Randy Maulana
                        </p>

                        <div className="flex gap-6">
                            <a
                                href="https://github.com/Randymaulana03"
                                target="_blank"
                                rel="noreferrer"
                                className="transition-colors hover:text-accent"
                            >
                                GitHub
                            </a>

                            <a
                                href="https://www.linkedin.com/in/randy-maulana-740a1422b/"
                                target="_blank"
                                rel="noreferrer"
                                className="transition-colors hover:text-accent"
                            >
                                LinkedIn
                            </a>
                        </div>

                        <p>Built with React</p>
                    </div>
                </footer>
            </div>
        </section>
    );
}

export default Contact;