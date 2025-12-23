import { motion } from 'framer-motion';

const SectionWrapper = ({
    children,
    id,
    className = "",
    title,
    subtitle,
    gradient = false
}) => {
    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.1,
                delayChildren: 0.2
            }
        }
    };

    const headerVariants = {
        hidden: { opacity: 0, y: 30 },
        visible: {
            opacity: 1,
            y: 0,
            transition: {
                duration: 0.6,
                ease: "easeOut"
            }
        }
    };

    return (
        <section
            id={id}
            className={className}
            style={{
                padding: '100px 0',
                position: 'relative',
                overflow: 'hidden',
            }}
        >
            {/* Background decoration */}
            <div style={{
                position: 'absolute',
                inset: 0,
                pointerEvents: 'none',
            }}>
                <div style={{
                    position: 'absolute',
                    top: '25%',
                    left: '-128px',
                    width: '256px',
                    height: '256px',
                    background: 'var(--border-highlight)',
                    opacity: 0.2,
                    borderRadius: '50%',
                    filter: 'blur(60px)',
                }} />
                <div style={{
                    position: 'absolute',
                    bottom: '25%',
                    right: '-128px',
                    width: '256px',
                    height: '256px',
                    background: 'var(--accent-end)',
                    opacity: 0.1,
                    borderRadius: '50%',
                    filter: 'blur(60px)',
                }} />
            </div>

            <motion.div
                style={{
                    maxWidth: '1280px',
                    margin: '0 auto',
                    padding: '0 16px',
                    position: 'relative',
                    zIndex: 10,
                }}
                variants={containerVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-100px" }}
            >
                {/* Section Header */}
                {title && (
                    <motion.div
                        style={{
                            textAlign: 'center',
                            marginBottom: '64px',
                        }}
                        variants={headerVariants}
                    >
                        <h2
                            className={gradient ? 'gradient-text' : ''}
                            style={{
                                fontFamily: "'Space Grotesk', system-ui, sans-serif",
                                fontSize: '2.5rem',
                                fontWeight: 700,
                                marginBottom: '16px',
                                color: gradient ? undefined : 'var(--text-primary)',
                            }}
                        >
                            {title}
                        </h2>
                        {subtitle && (
                            <p style={{
                                color: 'var(--text-secondary)',
                                fontSize: '1.125rem',
                                maxWidth: '600px',
                                margin: '0 auto',
                            }}>
                                {subtitle}
                            </p>
                        )}
                    </motion.div>
                )}

                {children}
            </motion.div>
        </section>
    );
};

export default SectionWrapper;
