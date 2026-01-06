import { motion } from "framer-motion";
import { CategoryConfig } from "@/config/categories";

interface UpdatesHeroProps {
    config: CategoryConfig;
}

export const UpdatesHero = ({ config }: UpdatesHeroProps) => {
    const { title, subtitle, theme } = config;

    const renderBackground = () => {
        switch (theme.heroVariant) {
            case 'geometric':
                return (
                    <div className="grid grid-cols-2 gap-4 transform -skew-y-12 scale-150">
                        {[...Array(4)].map((_, i) => (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.8, delay: 0.1 * (i + 1) }}
                                className={`w-64 h-64 bg-gradient-to-br ${theme.gradient} rounded-sm`}
                            />
                        ))}
                    </div>
                );
            case 'waves':
                return (
                    <div className="absolute inset-0 flex items-center justify-center opacity-20">
                        <div className={`w-[800px] h-[800px] bg-gradient-to-r ${theme.gradient} rounded-full blur-3xl animate-pulse`} />
                    </div>
                );
            case 'soft':
                return (
                    <div className="absolute inset-0 flex items-center justify-center opacity-20">
                        <div className="grid grid-cols-3 gap-8 transform rotate-12">
                            {[...Array(6)].map((_, i) => (
                                <div key={i} className={`w-32 h-32 rounded-full bg-gradient-to-br ${theme.gradient} blur-xl`} />
                            ))}
                        </div>
                    </div>
                );
            case 'restrained':
                return (
                    <div className="absolute inset-0 flex items-center justify-center opacity-10">
                        <div className={`w-full h-1 bg-gradient-to-r ${theme.gradient}`} />
                    </div>
                );
            default:
                return null;
        }
    };

    return (
        <div className="relative w-full overflow-hidden flex flex-col items-center justify-center py-24 lg:py-32">
            {/* Abstract Background Logo */}
            <div className="absolute inset-0 flex items-center justify-center opacity-10 pointer-events-none select-none overflow-hidden">
                {renderBackground()}
            </div>

            {/* Content */}
            <div className="relative z-10 text-center space-y-4 max-w-2xl px-4">
                <motion.h1
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tighter bg-clip-text text-transparent bg-gradient-to-b from-white to-white/70"
                >
                    {title}
                </motion.h1>
                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.1 }}
                    className="text-lg text-muted-foreground font-medium"
                >
                    {subtitle}
                </motion.p>
            </div>
        </div>
    );
};
