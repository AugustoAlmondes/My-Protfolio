import { motion } from 'motion/react';

const aiTools = [
    { name: 'Antigravity', icon: '/skills/antigravity.png' },
    { name: 'OpenCode', icon: '/skills/opencode.png' },
    { name: 'Claude', icon: '/skills/claude.png' },
    { name: 'Codex', icon: '/skills/codex.png' },
];

export default function ArtificialIntelligence() {
    return (
        <motion.section
            className="bg-background p-6 sm:p-8 md:p-10 rounded-2xl border-2 border-background-bright"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.6 }}
        >
            <motion.h2
                className="text-xl sm:text-2xl text-new-green mb-6"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
            >
                Inteligência Artificial
            </motion.h2>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4 md:gap-5">
                {aiTools.map((tool, index) => (
                    <motion.div
                        key={tool.name}
                        className="flex flex-col items-center justify-center gap-3 py-4 sm:py-5 px-3 sm:px-4 border-2 border-background-bright rounded-xl hover:border-border-line/70 transition-all duration-200 ease-in-out"
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.4, delay: index * 0.1 }}
                    >
                        <img
                            src={tool.icon}
                            alt={tool.name}
                            className="h-12 w-12 sm:h-16 sm:w-16 object-contain"
                        />
                        <h3 className="text-new-pink text-sm sm:text-base">{tool.name}</h3>
                    </motion.div>
                ))}
            </div>
        </motion.section>
    );
}
