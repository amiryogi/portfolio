import { motion } from 'framer-motion';
import { Link } from 'react-scroll';
import { ChevronDown, Download, ArrowRight } from 'lucide-react';
import { personalInfo } from '../data/portfolio';
import { techStack } from '../data/skills';

const Hero = () => {
    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.15,
                delayChildren: 0.3
            }
        }
    };

    const itemVariants = {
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

    const floatingVariants = {
        animate: (i) => ({
            y: [0, -15, 0],
            x: [0, 5, 0],
            rotate: [0, 5, 0],
            transition: {
                duration: 4 + i,
                repeat: Infinity,
                ease: "easeInOut"
            }
        })
    };

    const orbVariants = {
        animate: {
            scale: [1, 1.2, 1],
            opacity: [0.3, 0.5, 0.3],
            transition: {
                duration: 8,
                repeat: Infinity,
                ease: "easeInOut"
            }
        }
    };

    return (
        <section
            id="hero"
            style={{
                position: 'relative',
                minHeight: '100vh',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                overflow: 'hidden',
            }}
        >
            {/* Animated Background Orbs */}
            <div style={{
                position: 'absolute',
                inset: 0,
                overflow: 'hidden',
                pointerEvents: 'none',
            }}>
                <motion.div
                    style={{
                        position: 'absolute',
                        top: '25%',
                        left: '25%',
                        width: '384px',
                        height: '384px',
                        background: 'var(--accent-start)',
                        opacity: 0.15,
                        borderRadius: '50%',
                        filter: 'blur(100px)',
                    }}
                    variants={orbVariants}
                    animate="animate"
                />
                <motion.div
                    style={{
                        position: 'absolute',
                        bottom: '25%',
                        right: '25%',
                        width: '320px',
                        height: '320px',
                        background: 'var(--accent-end)',
                        opacity: 0.15,
                        borderRadius: '50%',
                        filter: 'blur(100px)',
                    }}
                    variants={orbVariants}
                    animate="animate"
                />
            </div>

            {/* Grid Pattern Overlay */}
            <div
                style={{
                    position: 'absolute',
                    inset: 0,
                    opacity: 0.03,
                    backgroundImage: `linear-gradient(var(--text-primary) 1px, transparent 1px),
                                      linear-gradient(90deg, var(--text-primary) 1px, transparent 1px)`,
                    backgroundSize: '50px 50px',
                    pointerEvents: 'none',
                }}
            />

            {/* Floating Tech Icons */}
            <div style={{
                position: 'absolute',
                inset: 0,
                overflow: 'hidden',
                pointerEvents: 'none',
            }}
                className="floating-icons"
            >
                {techStack.map((tech, i) => (
                    <motion.div
                        key={tech.name}
                        className="glass-card"
                        style={{
                            position: 'absolute',
                            padding: '12px',
                            borderRadius: '12px',
                            top: `${15 + (i * 12)}%`,
                            left: i % 2 === 0 ? `${5 + (i * 3)}%` : 'auto',
                            right: i % 2 !== 0 ? `${5 + (i * 2)}%` : 'auto',
                        }}
                        custom={i}
                        variants={floatingVariants}
                        animate="animate"
                    >
                        <span style={{ fontSize: '1.5rem' }}>{tech.icon}</span>
                    </motion.div>
                ))}
            </div>

            {/* Main Content */}
            <motion.div
                style={{
                    position: 'relative',
                    zIndex: 10,
                    maxWidth: '1024px',
                    margin: '0 auto',
                    padding: '0 16px',
                    textAlign: 'center',
                }}
                variants={containerVariants}
                initial="hidden"
                animate="visible"
            >
                {/* Status Badge */}
                <motion.div variants={itemVariants}>
                    <span
                        className="glass-card"
                        style={{
                            display: 'inline-flex',
                            alignItems: 'center',
                            gap: '8px',
                            padding: '8px 16px',
                            borderRadius: '9999px',
                            fontSize: '0.875rem',
                            color: 'var(--text-secondary)',
                            marginBottom: '24px',
                        }}
                    >
                        <span style={{
                            width: '8px',
                            height: '8px',
                            background: '#22c55e',
                            borderRadius: '50%',
                            animation: 'pulse 2s infinite',
                        }} />
                        Available for work
                    </span>
                </motion.div>

                {/* Main Heading */}
                <motion.h1
                    style={{
                        fontFamily: "'Space Grotesk', system-ui, sans-serif",
                        fontSize: 'clamp(2.5rem, 8vw, 5rem)',
                        fontWeight: 700,
                        lineHeight: 1.1,
                        marginBottom: '24px',
                    }}
                    variants={itemVariants}
                >
                    <span style={{ color: 'var(--text-primary)' }}>Hi, I'm </span>
                    <span className="gradient-text">{personalInfo.name.split(' ')[0]}</span>
                    <br />
                    <span style={{ color: 'var(--text-primary)' }}>{personalInfo.tagline}</span>
                </motion.h1>

                {/* Subtitle */}
                <motion.p
                    style={{
                        fontSize: 'clamp(1rem, 2vw, 1.25rem)',
                        color: 'var(--text-secondary)',
                        maxWidth: '672px',
                        margin: '0 auto 40px',
                    }}
                    variants={itemVariants}
                >
                    {personalInfo.title} passionate about building exceptional digital experiences
                    with modern technologies.
                </motion.p>

                {/* CTA Buttons */}
                <motion.div
                    style={{
                        display: 'flex',
                        flexDirection: 'row',
                        flexWrap: 'wrap',
                        alignItems: 'center',
                        justifyContent: 'center',
                        gap: '16px',
                    }}
                    variants={itemVariants}
                >
                    <Link
                        to="projects"
                        spy={true}
                        smooth={true}
                        duration={500}
                        offset={-80}
                    >
                        <motion.button
                            className="btn-primary"
                            style={{
                                display: 'flex',
                                alignItems: 'center',
                                gap: '8px',
                            }}
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                        >
                            <span>View My Work</span>
                            <ArrowRight size={18} />
                        </motion.button>
                    </Link>
                    <motion.a
                        href={personalInfo.resumeUrl}
                        className="btn-secondary"
                        style={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: '8px',
                            textDecoration: 'none',
                        }}
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                    >
                        <Download size={18} />
                        <span>Download CV</span>
                    </motion.a>
                </motion.div>

                {/* Stats */}
                <motion.div
                    style={{
                        display: 'grid',
                        gridTemplateColumns: 'repeat(4, 1fr)',
                        gap: '16px',
                        marginTop: '64px',
                        maxWidth: '768px',
                        margin: '64px auto 0',
                    }}
                    className="stats-grid"
                    variants={itemVariants}
                >
                    {personalInfo.stats.map((stat, index) => (
                        <motion.div
                            key={stat.label}
                            className="glass-card glass-card-hover"
                            style={{
                                padding: '24px 16px',
                                borderRadius: '16px',
                                textAlign: 'center',
                            }}
                            whileHover={{ y: -5 }}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.8 + index * 0.1 }}
                        >
                            <div
                                className="gradient-text"
                                style={{
                                    fontSize: 'clamp(1.5rem, 3vw, 1.875rem)',
                                    fontFamily: "'Space Grotesk', system-ui, sans-serif",
                                    fontWeight: 700,
                                    marginBottom: '4px',
                                }}
                            >
                                {stat.value}
                            </div>
                            <div style={{
                                fontSize: '0.75rem',
                                color: 'var(--text-muted)',
                            }}>
                                {stat.label}
                            </div>
                        </motion.div>
                    ))}
                </motion.div>
            </motion.div>

            {/* Scroll Indicator */}
            <motion.div
                style={{
                    position: 'absolute',
                    bottom: '40px',
                    left: '50%',
                    transform: 'translateX(-50%)',
                }}
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.5, duration: 0.5 }}
            >
                <Link
                    to="about"
                    spy={true}
                    smooth={true}
                    duration={500}
                    offset={-80}
                    style={{ cursor: 'pointer' }}
                >
                    <motion.div
                        style={{
                            display: 'flex',
                            flexDirection: 'column',
                            alignItems: 'center',
                            color: 'var(--text-muted)',
                            cursor: 'pointer',
                        }}
                        animate={{ y: [0, 8, 0] }}
                        transition={{ duration: 2, repeat: Infinity }}
                        whileHover={{ color: 'var(--text-primary)' }}
                    >
                        <span style={{ fontSize: '0.75rem', marginBottom: '8px' }}>Scroll Down</span>
                        <ChevronDown size={20} />
                    </motion.div>
                </Link>
            </motion.div>

            {/* Responsive Styles */}
            <style>{`
                .floating-icons {
                    display: none;
                }
                .stats-grid {
                    grid-template-columns: repeat(2, 1fr) !important;
                }
                @media (min-width: 640px) {
                    .stats-grid {
                        grid-template-columns: repeat(4, 1fr) !important;
                    }
                }
                @media (min-width: 1024px) {
                    .floating-icons {
                        display: block;
                    }
                }
                @keyframes pulse {
                    0%, 100% { opacity: 1; }
                    50% { opacity: 0.5; }
                }
            `}</style>
        </section>
    );
};

export default Hero;
