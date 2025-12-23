import { motion } from 'framer-motion';
import { Monitor, Server, Database, Wrench } from 'lucide-react';
import SectionWrapper from './SectionWrapper';
import { skills } from '../data/skills';

const iconMap = {
    Monitor,
    Server,
    Database,
    Wrench
};

const Skills = () => {
    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.15
            }
        }
    };

    const cardVariants = {
        hidden: { opacity: 0, y: 30 },
        visible: {
            opacity: 1,
            y: 0,
            transition: {
                duration: 0.5,
                ease: "easeOut"
            }
        }
    };

    const progressVariants = {
        hidden: { width: 0 },
        visible: (level) => ({
            width: `${level}%`,
            transition: {
                duration: 1,
                ease: "easeOut",
                delay: 0.3
            }
        })
    };

    const additionalTech = ['Git', 'GitHub Actions', 'Jest', 'Cypress', 'Webpack', 'Vite', 'Sass', 'Material UI', 'Shadcn UI'];

    return (
        <SectionWrapper
            id="skills"
            title="Skills & Expertise"
            subtitle="Technologies and tools I use to bring ideas to life"
            gradient
        >
            <motion.div
                style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(1, 1fr)',
                    gap: '24px',
                }}
                className="skills-grid"
                variants={containerVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-50px" }}
            >
                {Object.entries(skills).map(([key, category]) => {
                    const IconComponent = iconMap[category.icon];

                    return (
                        <motion.div
                            key={key}
                            className="glass-card glass-card-hover"
                            style={{
                                borderRadius: '16px',
                                padding: '24px',
                            }}
                            variants={cardVariants}
                            whileHover={{ y: -5 }}
                        >
                            {/* Category Header */}
                            <div style={{
                                display: 'flex',
                                alignItems: 'center',
                                gap: '12px',
                                marginBottom: '24px',
                            }}>
                                <div style={{
                                    width: '48px',
                                    height: '48px',
                                    borderRadius: '12px',
                                    background: 'linear-gradient(135deg, #6366f1, #8b5cf6)',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                }}>
                                    <IconComponent style={{ width: '24px', height: '24px', color: '#ffffff' }} />
                                </div>
                                <h3 style={{
                                    fontFamily: "'Space Grotesk', system-ui, sans-serif",
                                    fontSize: '1.25rem',
                                    fontWeight: 600,
                                    color: 'var(--text-primary)',
                                }}>
                                    {category.title}
                                </h3>
                            </div>

                            {/* Skills List */}
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                                {category.items.map((skill, index) => (
                                    <motion.div
                                        key={skill.name}
                                        initial={{ opacity: 0, x: -20 }}
                                        whileInView={{ opacity: 1, x: 0 }}
                                        viewport={{ once: true }}
                                        transition={{ delay: index * 0.05 }}
                                    >
                                        <div style={{
                                            display: 'flex',
                                            justifyContent: 'space-between',
                                            alignItems: 'center',
                                            marginBottom: '8px',
                                        }}>
                                            <span style={{
                                                fontSize: '0.875rem',
                                                color: 'var(--text-secondary)',
                                            }}>
                                                {skill.name}
                                            </span>
                                            <span style={{
                                                fontSize: '0.75rem',
                                                color: 'var(--text-muted)',
                                            }}>
                                                {skill.level}%
                                            </span>
                                        </div>

                                        {/* Progress Bar */}
                                        <div style={{
                                            height: '8px',
                                            background: 'var(--bg-glass)',
                                            borderRadius: '4px',
                                            overflow: 'hidden',
                                        }}>
                                            <motion.div
                                                style={{
                                                    height: '100%',
                                                    borderRadius: '4px',
                                                    background: 'linear-gradient(to right, #6366f1, #8b5cf6)',
                                                }}
                                                custom={skill.level}
                                                variants={progressVariants}
                                                initial="hidden"
                                                whileInView="visible"
                                                viewport={{ once: true }}
                                            />
                                        </div>
                                    </motion.div>
                                ))}
                            </div>
                        </motion.div>
                    );
                })}
            </motion.div>

            {/* Tech Stack Badges */}
            <motion.div
                style={{
                    marginTop: '48px',
                    textAlign: 'center',
                }}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.5 }}
            >
                <p style={{
                    color: 'var(--text-muted)',
                    fontSize: '0.875rem',
                    marginBottom: '16px',
                }}>Also experienced with</p>
                <div style={{
                    display: 'flex',
                    flexWrap: 'wrap',
                    justifyContent: 'center',
                    gap: '12px',
                }}>
                    {additionalTech.map((tech, index) => (
                        <motion.span
                            key={tech}
                            className="glass-card"
                            style={{
                                padding: '8px 16px',
                                borderRadius: '9999px',
                                fontSize: '0.875rem',
                                color: 'var(--text-secondary)',
                                cursor: 'default',
                            }}
                            initial={{ opacity: 0, scale: 0.8 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.6 + index * 0.05 }}
                            whileHover={{ scale: 1.05, color: 'var(--text-primary)' }}
                        >
                            {tech}
                        </motion.span>
                    ))}
                </div>
            </motion.div>

            {/* Responsive Styles */}
            <style>{`
                @media (min-width: 768px) {
                    .skills-grid {
                        grid-template-columns: repeat(2, 1fr) !important;
                    }
                }
            `}</style>
        </SectionWrapper>
    );
};

export default Skills;
