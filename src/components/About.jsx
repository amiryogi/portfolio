import { motion } from 'framer-motion';
import { Code, Coffee, Rocket, Heart } from 'lucide-react';
import SectionWrapper from './SectionWrapper';
import { personalInfo } from '../data/portfolio';
import profileImage from '../assets/amir.jpg';

const About = () => {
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

    const highlights = [
        {
            icon: Code,
            title: "Clean Code",
            description: "Writing maintainable, scalable, and well-documented code"
        },
        {
            icon: Rocket,
            title: "Performance",
            description: "Optimizing for speed and delivering fast user experiences"
        },
        {
            icon: Coffee,
            title: "Dedication",
            description: "Committed to continuous learning and improvement"
        },
        {
            icon: Heart,
            title: "Passion",
            description: "Love for creating beautiful and functional applications"
        }
    ];

    return (
        <SectionWrapper
            id="about"
            title="About Me"
            subtitle="Get to know me a little better - my journey, passion, and what drives me as a developer"
            gradient
        >
            <div style={{
                display: 'grid',
                gridTemplateColumns: '1fr',
                gap: '48px',
                alignItems: 'center',
            }}
                className="about-grid"
            >
                {/* Left Side - Image/Visual */}
                <motion.div
                    style={{ position: 'relative' }}
                    variants={itemVariants}
                >
                    <div style={{
                        position: 'relative',
                        width: '100%',
                        maxWidth: '448px',
                        margin: '0 auto',
                    }}>
                        {/* Profile Image Container */}
                        <motion.div
                            className="gradient-border"
                            style={{
                                position: 'relative',
                                aspectRatio: '1',
                                borderRadius: '24px',
                                overflow: 'hidden',
                            }}
                            whileHover={{ scale: 1.02 }}
                            transition={{ duration: 0.3 }}
                        >
                            {/* Profile Image */}
                            <img
                                src={profileImage}
                                alt={personalInfo.name}
                                style={{
                                    width: '100%',
                                    height: '100%',
                                    objectFit: 'cover',
                                    objectPosition: 'center top',
                                }}
                            />

                            {/* Overlay gradient for style */}
                            <div style={{
                                position: 'absolute',
                                inset: 0,
                                background: 'linear-gradient(to top, rgba(10, 10, 15, 0.6) 0%, transparent 50%)',
                                pointerEvents: 'none',
                            }} />
                        </motion.div>

                        {/* Floating decoration elements */}
                        <motion.div
                            className="glass-card"
                            style={{
                                position: 'absolute',
                                top: '-16px',
                                right: '-16px',
                                width: '80px',
                                height: '80px',
                                borderRadius: '16px',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                            }}
                            animate={{ y: [0, -10, 0], rotate: [0, 5, 0] }}
                            transition={{ duration: 4, repeat: Infinity }}
                        >
                            <span style={{ fontSize: '2rem' }}>💻</span>
                        </motion.div>
                        <motion.div
                            className="glass-card"
                            style={{
                                position: 'absolute',
                                bottom: '-16px',
                                left: '-16px',
                                width: '64px',
                                height: '64px',
                                borderRadius: '16px',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                            }}
                            animate={{ y: [0, 10, 0], rotate: [0, -5, 0] }}
                            transition={{ duration: 3, repeat: Infinity }}
                        >
                            <span style={{ fontSize: '1.5rem' }}>⚡</span>
                        </motion.div>
                    </div>
                </motion.div>

                {/* Right Side - Content */}
                <motion.div
                    style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}
                    variants={itemVariants}
                >
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                        <h3 style={{
                            fontFamily: "'Space Grotesk', system-ui, sans-serif",
                            fontSize: '1.5rem',
                            fontWeight: 600,
                            color: 'var(--text-primary)',
                        }}>
                            Turning Ideas into <span className="gradient-text">Reality</span>
                        </h3>
                        <p style={{ color: 'var(--text-secondary)', lineHeight: 1.7 }}>
                            {personalInfo.description}
                        </p>
                        <p style={{ color: 'var(--text-secondary)', lineHeight: 1.7 }}>
                            When I'm not coding, you'll find me exploring new technologies,
                            contributing to open-source projects, or enjoying a good cup of coffee
                            while brainstorming the next big idea.
                        </p>
                    </div>

                    {/* Highlight Cards */}
                    <div style={{
                        display: 'grid',
                        gridTemplateColumns: 'repeat(2, 1fr)',
                        gap: '16px',
                        marginTop: '16px',
                    }}>
                        {highlights.map((item, index) => (
                            <motion.div
                                key={item.title}
                                className="glass-card glass-card-hover"
                                style={{
                                    padding: '16px',
                                    borderRadius: '12px',
                                }}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.1 }}
                                whileHover={{ y: -5 }}
                            >
                                <item.icon style={{
                                    width: '32px',
                                    height: '32px',
                                    color: '#6366f1',
                                    marginBottom: '12px',
                                }} />
                                <h4 style={{
                                    fontWeight: 600,
                                    color: 'var(--text-primary)',
                                    fontSize: '0.875rem',
                                    marginBottom: '4px',
                                }}>
                                    {item.title}
                                </h4>
                                <p style={{
                                    fontSize: '0.75rem',
                                    color: 'var(--text-muted)',
                                }}>
                                    {item.description}
                                </p>
                            </motion.div>
                        ))}
                    </div>

                    {/* Quick Info */}
                    <div style={{
                        display: 'flex',
                        flexWrap: 'wrap',
                        gap: '16px',
                        paddingTop: '16px',
                    }}>
                        <div style={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: '8px',
                            fontSize: '0.875rem',
                            color: 'var(--text-secondary)',
                        }}>
                            <span style={{
                                width: '8px',
                                height: '8px',
                                background: '#6366f1',
                                borderRadius: '50%',
                            }} />
                            {personalInfo.location}
                        </div>
                        <div style={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: '8px',
                            fontSize: '0.875rem',
                            color: 'var(--text-secondary)',
                        }}>
                            <span style={{
                                width: '8px',
                                height: '8px',
                                background: '#8b5cf6',
                                borderRadius: '50%',
                            }} />
                            {personalInfo.email}
                        </div>
                    </div>
                </motion.div>
            </div>

            {/* Responsive Styles */}
            <style>{`
                @media (min-width: 1024px) {
                    .about-grid {
                        grid-template-columns: 1fr 1fr !important;
                        gap: 64px !important;
                    }
                }
            `}</style>
        </SectionWrapper>
    );
};

export default About;
