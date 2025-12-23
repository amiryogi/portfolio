import { motion } from 'framer-motion';
import { Briefcase, Calendar, MapPin, ExternalLink } from 'lucide-react';
import SectionWrapper from './SectionWrapper';
import { experience } from '../data/portfolio';

const Experience = () => {
    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.2
            }
        }
    };

    const itemVariants = {
        hidden: { opacity: 0, x: -30 },
        visible: {
            opacity: 1,
            x: 0,
            transition: {
                duration: 0.5,
                ease: "easeOut"
            }
        }
    };

    const lineVariants = {
        hidden: { height: 0 },
        visible: {
            height: "100%",
            transition: {
                duration: 1,
                ease: "easeOut"
            }
        }
    };

    return (
        <SectionWrapper
            id="experience"
            title="Work Experience"
            subtitle="My professional journey and the companies I've had the privilege to work with"
            gradient
        >
            <motion.div
                style={{
                    position: 'relative',
                    maxWidth: '896px',
                    margin: '0 auto',
                }}
                variants={containerVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-100px" }}
            >
                {/* Timeline Line */}
                <div style={{
                    position: 'absolute',
                    left: '0',
                    top: 0,
                    bottom: 0,
                    width: '1px',
                    background: 'var(--border-glass)',
                }}
                    className="timeline-line"
                >
                    <motion.div
                        style={{
                            width: '100%',
                            background: 'linear-gradient(to bottom, #6366f1, #8b5cf6, #ec4899)',
                        }}
                        variants={lineVariants}
                    />
                </div>

                {/* Experience Items */}
                {experience.map((item, index) => (
                    <motion.div
                        key={item.id}
                        style={{
                            position: 'relative',
                            display: 'flex',
                            gap: '32px',
                            marginBottom: '48px',
                            paddingLeft: '32px',
                        }}
                        className="experience-item"
                        variants={itemVariants}
                    >
                        {/* Timeline Dot */}
                        <motion.div
                            style={{
                                position: 'absolute',
                                left: '-8px',
                                width: '16px',
                                height: '16px',
                                background: 'linear-gradient(to right, #6366f1, #8b5cf6)',
                                borderRadius: '50%',
                                zIndex: 10,
                            }}
                            className="timeline-dot"
                            initial={{ scale: 0 }}
                            whileInView={{ scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1, type: "spring", stiffness: 500 }}
                        >
                            <div style={{
                                position: 'absolute',
                                inset: 0,
                                borderRadius: '50%',
                                background: '#6366f1',
                                animation: 'ping 2s infinite',
                                opacity: 0.2,
                            }} />
                        </motion.div>

                        {/* Content Card */}
                        <motion.div
                            className="glass-card glass-card-hover"
                            style={{
                                flex: 1,
                                padding: '24px',
                                borderRadius: '16px',
                            }}
                            whileHover={{ y: -5 }}
                        >
                            {/* Header */}
                            <div style={{
                                display: 'flex',
                                flexWrap: 'wrap',
                                alignItems: 'flex-start',
                                justifyContent: 'space-between',
                                gap: '16px',
                                marginBottom: '16px',
                            }}>
                                <div>
                                    <h3 style={{
                                        fontFamily: "'Space Grotesk', system-ui, sans-serif",
                                        fontSize: '1.25rem',
                                        fontWeight: 600,
                                        color: 'var(--text-primary)',
                                        marginBottom: '4px',
                                    }}>
                                        {item.role}
                                    </h3>
                                    <a
                                        href={item.companyUrl}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        style={{
                                            display: 'flex',
                                            alignItems: 'center',
                                            gap: '4px',
                                            color: '#6366f1',
                                            textDecoration: 'none',
                                            transition: 'color 0.3s ease',
                                        }}
                                    >
                                        {item.company}
                                        <ExternalLink style={{ width: '12px', height: '12px' }} />
                                    </a>
                                </div>

                                {/* Duration Badge */}
                                <div
                                    className="glass-card"
                                    style={{
                                        display: 'flex',
                                        alignItems: 'center',
                                        gap: '8px',
                                        padding: '6px 12px',
                                        borderRadius: '9999px',
                                        fontSize: '0.875rem',
                                        color: 'var(--text-secondary)',
                                    }}
                                >
                                    <Calendar style={{ width: '16px', height: '16px' }} />
                                    {item.duration}
                                </div>
                            </div>

                            {/* Location */}
                            <div style={{
                                display: 'flex',
                                alignItems: 'center',
                                gap: '8px',
                                fontSize: '0.875rem',
                                color: 'var(--text-muted)',
                                marginBottom: '16px',
                            }}>
                                <MapPin style={{ width: '16px', height: '16px' }} />
                                {item.location}
                            </div>

                            {/* Description */}
                            <ul style={{
                                display: 'flex',
                                flexDirection: 'column',
                                gap: '8px',
                                marginBottom: '16px',
                                listStyle: 'none',
                                padding: 0,
                            }}>
                                {item.description.map((point, i) => (
                                    <motion.li
                                        key={i}
                                        style={{
                                            display: 'flex',
                                            alignItems: 'flex-start',
                                            gap: '8px',
                                            fontSize: '0.875rem',
                                            color: 'var(--text-secondary)',
                                        }}
                                        initial={{ opacity: 0, x: -10 }}
                                        whileInView={{ opacity: 1, x: 0 }}
                                        viewport={{ once: true }}
                                        transition={{ delay: i * 0.1 }}
                                    >
                                        <span style={{
                                            width: '6px',
                                            height: '6px',
                                            background: '#6366f1',
                                            borderRadius: '50%',
                                            marginTop: '8px',
                                            flexShrink: 0,
                                        }} />
                                        {point}
                                    </motion.li>
                                ))}
                            </ul>

                            {/* Tech Stack */}
                            <div style={{
                                display: 'flex',
                                flexWrap: 'wrap',
                                gap: '8px',
                                paddingTop: '16px',
                                borderTop: '1px solid var(--border-glass)',
                            }}>
                                {item.tech.map((tech) => (
                                    <span
                                        key={tech}
                                        className="glass-card"
                                        style={{
                                            padding: '4px 12px',
                                            borderRadius: '9999px',
                                            fontSize: '0.75rem',
                                            color: 'var(--text-secondary)',
                                        }}
                                    >
                                        {tech}
                                    </span>
                                ))}
                            </div>
                        </motion.div>
                    </motion.div>
                ))}

                {/* End Marker */}
                <motion.div
                    style={{
                        position: 'absolute',
                        left: '-16px',
                        bottom: 0,
                    }}
                    className="end-marker"
                    initial={{ scale: 0 }}
                    whileInView={{ scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.5, type: "spring", stiffness: 500 }}
                >
                    <div
                        className="glass-card"
                        style={{
                            width: '32px',
                            height: '32px',
                            borderRadius: '50%',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                        }}
                    >
                        <Briefcase style={{ width: '16px', height: '16px', color: '#6366f1' }} />
                    </div>
                </motion.div>
            </motion.div>

            {/* Responsive Styles */}
            <style>{`
                @keyframes ping {
                    0% { transform: scale(1); opacity: 0.2; }
                    50% { transform: scale(1.5); opacity: 0; }
                    100% { transform: scale(1); opacity: 0.2; }
                }
                @media (min-width: 768px) {
                    .timeline-line {
                        left: 50% !important;
                        transform: translateX(-50%);
                    }
                    .experience-item {
                        padding-left: 0 !important;
                    }
                    .experience-item:nth-child(odd) {
                        flex-direction: row-reverse;
                        padding-right: calc(50% + 32px);
                    }
                    .experience-item:nth-child(even) {
                        padding-left: calc(50% + 32px);
                    }
                    .timeline-dot {
                        left: 50% !important;
                        transform: translateX(-50%);
                    }
                    .end-marker {
                        left: 50% !important;
                        transform: translateX(-50%);
                    }
                }
            `}</style>
        </SectionWrapper>
    );
};

export default Experience;
