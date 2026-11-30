import { motion } from 'motion/react';

const studying = [
    {
        name: 'Java',
        icon: '/skills/java.png',
        description: 'Linguagem de programação orientada a objetos',
    },
    {
        name: 'Quarkus',
        icon: '/skills/quarkus.png',
        description: 'Framework Java para aplicações cloud-native',
    },
];

export default function CurrentlyStudying() {
    return (
        <motion.section
            className="bg-background p-6 sm:p-8 md:p-10 rounded-2xl border-2 border-background-bright"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.6 }}
        >
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-6">
                <h2 className="text-xl sm:text-2xl text-new-green">
                    Estudando atualmente
                </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
                {studying.map((tech, index) => (
                    <motion.div
                        key={tech.name}
                        className="flex items-center gap-4 p-4 sm:p-5 border-2 border-background-bright rounded-xl hover:border-border-line/70 transition-all duration-200 ease-in-out"
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.4, delay: index * 0.15 }}
                    >
                        <img
                            src={tech.icon}
                            alt={tech.name}
                            className="h-12 w-12 sm:h-14 sm:w-14 object-contain"
                        />
                        <div>
                            <h3 className="text-new-pink text-base sm:text-lg">{tech.name}</h3>
                            <p className="text-white text-[10px] sm:text-xs">{tech.description}</p>
                        </div>
                    </motion.div>
                ))}
            </div>
        </motion.section>
    );
}
