import { motion } from "framer-motion";

const approaches = [
    {
        number: "01",
        title: "Build",
        description:
            "Turning ideas into practical web experiences, tools, and interactive projects.",
    },
    {
        number: "02",
        title: "Explore",
        description:
            "Understanding how systems, networks, and technologies work beyond the surface.",
    },
    {
        number: "03",
        title: "Learn",
        description:
            "Improving through hands-on projects, experimentation, and solving real problems.",
    },
];

function About() {
    return (
        <section id="about" className="relative py-32 lg:py-40">
            <div className="mx-auto w-full max-w-7xl px-6 lg:px-10">
                {/* Heading */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.3 }}
                    transition={{ duration: 0.7, ease: "easeOut" }}
                    className="grid gap-10 lg:grid-cols-[1fr_1.5fr]"
                >
                    <div>
                        <p className="text-xs font-medium uppercase tracking-[0.35em] text-accent sm:text-sm">
                            About / Approach
                        </p>
                    </div>

                    <div>
                        <h2 className="max-w-4xl text-4xl font-semibold leading-[1.05] tracking-[-0.04em] text-text sm:text-5xl lg:text-6xl">
                            I like building things that are useful,
                            <span className="text-accent"> understandable, </span>
                            and technically interesting.
                        </h2>

                        <p className="mt-8 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">
                            As an Informatics student, I enjoy working across
                            different parts of technology — from building web
                            interfaces to exploring how systems and networks
                            work underneath.
                        </p>
                    </div>
                </motion.div>

                {/* Approach */}
                <div className="mt-24 border-t border-white/10">
                    {approaches.map((item, index) => (
                        <motion.div
                            key={item.number}
                            initial={{ opacity: 0, y: 25 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, amount: 0.2 }}
                            transition={{
                                duration: 0.6,
                                delay: index * 0.1,
                                ease: "easeOut",
                            }}
                            className="grid gap-6 border-b border-white/10 py-8 lg:grid-cols-[80px_1fr_1.5fr] lg:items-start lg:gap-12 lg:py-10"
                        >
                            <p className="text-sm font-medium tracking-[0.2em] text-accent">
                                {item.number}
                            </p>

                            <h3 className="text-2xl font-medium capitalize tracking-[-0.02em] text-text sm:text-3xl">
                                {item.title}
                            </h3>

                            <p className="max-w-xl text-base leading-relaxed text-muted sm:text-lg">
                                {item.description}
                            </p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}

export default About;