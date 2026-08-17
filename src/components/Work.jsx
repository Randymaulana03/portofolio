import { ArrowUpRight } from "lucide-react";
import { motion } from "framer-motion";

const projects = [
    {
        number: "01",
        title: "Gampong Paya Baroh",
        category: "Web Development · GIS",
        description:
            "A responsive village profile website built to present local information, activities, and potential in a clear digital platform.",
        tech: ["CodeIgniter 4", "PHP", "MySQL", "QGIS"],
        link: "http://paya-baroh.page.gd/",
    },
    {
        number: "02",
        title: "Interactive Educational Game",
        category: "Web Development",
        description:
            "An interactive educational game designed to combine learning activities with engaging browser-based experiences.",
        tech: ["React", "Vite", "JavaScript"],
        link: "https://game-edukasi-final.vercel.app/",
    },
    {
        number: "03",
        title: "Phishing Detection Extension (Work in Progress)",
        category: "Cybersecurity · AI · Browser Extension",
        description:
            "A browser extension in development that analyzes website characteristics to identify potential phishing threats and provide users with an early warning before interacting with suspicious pages.",
        tech: ["JavaScript", "Python", "Chrome Extension", "Machine Learning"],
        link: "",
    },
];

function Work() {
    return (
        <section id="work" className="relative py-32 lg:py-40">
            <div className="mx-auto w-full max-w-7xl px-6 lg:px-10">
                {/* Section heading */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.3 }}
                    transition={{ duration: 0.7, ease: "easeOut" }}
                    className="mb-20 max-w-2xl"
                >
                    <p className="mb-5 text-xs font-medium uppercase tracking-[0.35em] text-accent sm:text-sm">
                        Selected Work
                    </p>

                    <h2 className="text-4xl font-semibold leading-tight tracking-[-0.04em] text-text sm:text-5xl lg:text-6xl">
                        Things I've built
                        <span className="text-accent">.</span>
                    </h2>

                    <p className="mt-6 max-w-xl text-base leading-relaxed text-muted sm:text-lg">
                        A selection of practical projects across web development
                        and interactive digital experiences.
                    </p>
                </motion.div>

                {/* Projects */}
                <div className="border-t border-white/10">
                    {projects.map((project, index) => {
                        // Memeriksa apakah link tersedia
                        const hasLink = Boolean(project.link && project.link.trim() !== "");

                        return (
                            <motion.article
                                key={project.number}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true, amount: 0.2 }}
                                transition={{
                                    duration: 0.7,
                                    delay: index * 0.1,
                                    ease: "easeOut",
                                }}
                                className="group border-b border-white/10 py-10 lg:py-14"
                            >
                                <div className="grid gap-8 lg:grid-cols-[80px_1fr_auto] lg:items-start lg:gap-12">
                                    {/* Number */}
                                    <p className="text-sm font-medium tracking-[0.2em] text-accent">
                                        {project.number}
                                    </p>

                                    {/* Main content */}
                                    <div>
                                        <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
                                            <h3 className="text-3xl font-medium tracking-[-0.03em] text-text transition-colors group-hover:text-accent sm:text-4xl">
                                                {project.title}
                                            </h3>

                                            <span className="text-xs uppercase tracking-[0.18em] text-muted">
                                                {project.category}
                                            </span>
                                        </div>

                                        <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">
                                            {project.description}
                                        </p>

                                        <div className="mt-6 flex flex-wrap gap-x-5 gap-y-2">
                                            {project.tech.map((item) => (
                                                <span
                                                    key={item}
                                                    className="text-xs uppercase tracking-[0.16em] text-text/60"
                                                >
                                                    {item}
                                                </span>
                                            ))}
                                        </div>
                                    </div>

                                    {/* Link */}
                                    <a
                                        href={hasLink ? project.link : "#contact"}
                                        target={hasLink ? "_blank" : undefined}
                                        rel={hasLink ? "noopener noreferrer" : undefined}
                                        className="group/link inline-flex items-center gap-2 text-sm font-medium text-text transition-colors hover:text-accent"
                                    >
                                        View Project
                                        <ArrowUpRight
                                            size={17}
                                            className="transition-transform group-hover/link:-translate-y-1 group-hover/link:translate-x-1"
                                        />
                                    </a>
                                </div>
                            </motion.article>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}

export default Work;