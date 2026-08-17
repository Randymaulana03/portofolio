import { motion } from "framer-motion";

const groups = [
    {
        number: "01",
        title: "Web Development",
        description:
            "Technologies I use to build websites, interfaces, and interactive experiences.",
        items: [
            "HTML",
            "CSS",
            "JavaScript",
            "React",
            "PHP",
            "MySQL",
            "Vite",
            "WordPress",
        ],
    },
    {
        number: "02",
        title: "Networks & Systems",
        description:
            "Areas I'm interested in exploring through networking projects and hands-on experimentation.",
        items: [
            "Computer Networking",
            "Network Analysis",
            "Linux",
        ],
    },
    {
        number: "03",
        title: "Tools",
        description:
            "Tools I use throughout development, experimentation, and project work.",
        items: [
            "Git",
            "GitHub",
            "QGIS",
            "VS Code",
            "Adobe Photoshop",
            "Adobe Premiere",
        ],
    },
];

function Toolkit() {
    return (
        <section id="toolkit" className="relative py-32 lg:py-40">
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
                            Toolkit
                        </p>
                    </div>

                    <div>
                        <h2 className="max-w-4xl text-4xl font-semibold leading-[1.05] tracking-[-0.04em] text-text sm:text-5xl lg:text-6xl">
                            Technologies I use,
                            <span className="text-accent"> explore, </span>
                            and learn.
                        </h2>

                        <p className="mt-8 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">
                            A collection of technologies and tools I've worked
                            with through coursework, personal projects, and
                            hands-on experimentation.
                        </p>
                    </div>
                </motion.div>

                {/* Toolkit groups */}
                <div className="mt-24 border-t border-white/10">
                    {groups.map((group, index) => (
                        <motion.div
                            key={group.number}
                            initial={{ opacity: 0, y: 25 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, amount: 0.2 }}
                            transition={{
                                duration: 0.6,
                                delay: index * 0.1,
                                ease: "easeOut",
                            }}
                            className="grid gap-8 border-b border-white/10 py-10 lg:grid-cols-[80px_1fr_1.5fr] lg:gap-12 lg:py-12"
                        >
                            {/* Number */}
                            <p className="text-sm font-medium tracking-[0.2em] text-accent">
                                {group.number}
                            </p>

                            {/* Title */}
                            <div>
                                <h3 className="text-2xl font-medium tracking-[-0.02em] text-text sm:text-3xl">
                                    {group.title}
                                </h3>

                                <p className="mt-4 max-w-sm text-sm leading-relaxed text-muted">
                                    {group.description}
                                </p>
                            </div>

                            {/* Technologies */}
                            <div className="flex flex-wrap content-start gap-2.5">
                                {group.items.map((item) => (
                                    <span
                                        key={item}
                                        className="border border-white/10 px-3.5 py-2 text-xs uppercase tracking-[0.12em] text-text/70 transition-colors hover:border-accent/40 hover:text-accent"
                                    >
                                        {item}
                                    </span>
                                ))}
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}

export default Toolkit; 