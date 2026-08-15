import { ArrowDown, ArrowUpRight } from "lucide-react";
import { motion } from "framer-motion";
import portrait from "../assets/portrait.webp";

function Hero() {
    return (
        <section
            id="home"
            className="relative flex min-h-dvh items-center overflow-hidden"
        >
            {/* Decorative glow */}
            <div className="pointer-events-none absolute -right-40 top-1/4 h-96 w-96 rounded-full bg-accent/5 blur-3xl" />

            <div className="mx-auto flex min-h-dvh w-full max-w-7xl items-center px-6 lg:px-10">
                <div className="grid w-full translate-y-10 items-center gap-5 lg:translate-y-0 lg:grid-cols-[1fr_auto]">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.7, ease: "easeOut" }}
                        className="max-w-4xl"
                    >
                        <p className="mb-6 text-xs font-medium uppercase tracking-[0.35em] text-accent sm:text-sm">
                            Informatics · Web Development · Networks
                        </p>

                        <h1 className="text-[clamp(3.5rem,14vw,10rem)] font-semibold leading-[0.82] tracking-[-0.07em] text-text">
                            Randy Maulana
                            <span className="text-accent">.</span>
                        </h1>

                        <div className="mt-10 max-w-xl">
                            <p className="text-lg leading-relaxed text-muted sm:text-xl">
                                Informatics student focused on web development and network technologies,
                                building practical projects along the way.
                            </p>
                        </div>

                        <div className="mt-10 flex flex-wrap gap-4">
                            <a
                                href="#work"
                                className="group inline-flex items-center gap-3 bg-accent px-6 py-3.5 text-sm font-semibold text-bg transition-transform hover:-translate-y-1"
                            >
                                View Projects
                                <ArrowUpRight
                                    size={17}
                                    className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                                />
                            </a>

                            <a
                                href="#contact"
                                className="inline-flex items-center border border-white/15 px-6 py-3.5 text-sm font-medium text-text transition-colors hover:border-accent hover:text-accent"
                            >
                                Get in touch
                            </a>
                        </div>
                    </motion.div>

                    <div className="flex flex-col">
                        {/* Portrait - Desktop Only */}
                        <motion.div
                            initial={{ opacity: 0, x: 30 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{
                                delay: 0.4,
                                duration: 0.8,
                                ease: "easeOut",
                            }}
                            className="hidden w-[320px] lg:block xl:w-90"
                        >
                            <div className="relative aspect-3/4 overflow-hidden bg-surface">
                                <img
                                    src={portrait}
                                    alt="Randy Maulana"
                                    className="h-full w-full object-cover"
                                />

                                <div className="pointer-events-none absolute inset-0 bg-linear-to-t from-bg/40 via-transparent to-transparent" />

                                <div className="absolute bottom-0 left-0 h-1 w-20 bg-accent" />
                            </div>
                        </motion.div>

                        {/* Fields */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{
                                delay: 0.7,
                                duration: 0.7,
                                ease: "easeOut",
                            }}
                            className="mt-12 flex gap-6 sm:gap-10 lg:mt-6"
                        >
                            <div className="border-l border-white/10 pl-5">
                                <p className="text-4xl font-light tracking-tighter text-accent">
                                    01
                                </p>

                                <p className="mt-2 text-xs uppercase leading-relaxed tracking-[0.2em] text-muted">
                                    Web
                                    <br />
                                    Development
                                </p>
                            </div>

                            <div className="border-l border-white/10 pl-5">
                                <p className="text-4xl font-light tracking-tighter text-accent">
                                    02
                                </p>

                                <p className="mt-2 text-xs uppercase leading-relaxed tracking-[0.2em] text-muted">
                                    Networks
                                    <br />
                                    & Systems
                                </p>
                            </div>
                        </motion.div>
                    </div>
            </div>

                    <motion.a
                        href="#work"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 1, duration: 0.8 }}
                        className="absolute bottom-8 left-6 hidden items-center gap-3 text-xs uppercase tracking-[0.25em] text-muted transition-colors hover:text-accent lg:left-10 lg:flex"
                    >
                        <ArrowDown size={15} />
                        Scroll to explore
                    </motion.a>
                </div>
        </section>
    );
}

export default Hero;