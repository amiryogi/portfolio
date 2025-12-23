import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ExternalLink, Github, ArrowUpRight } from 'lucide-react';
import SectionWrapper from './SectionWrapper';
import { projects } from '../data/portfolio';

const filterCategories = [
    { id: 'all', label: 'All Projects' },
    { id: 'fullstack', label: 'Full Stack' },
    { id: 'frontend', label: 'Frontend' },
    { id: 'backend', label: 'Backend' }
];

const Projects = () => {
    const [activeFilter, setActiveFilter] = useState('all');
    const [hoveredProject, setHoveredProject] = useState(null);

    const filteredProjects = activeFilter === 'all'
        ? projects
        : projects.filter(project => project.category === activeFilter);

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.1
            }
        }
    };

    const projectVariants = {
        hidden: { opacity: 0, y: 30 },
        visible: {
            opacity: 1,
            y: 0,
            transition: {
                duration: 0.5,
                ease: "easeOut"
            }
        },
        exit: {
            opacity: 0,
            scale: 0.9,
            transition: {
                duration: 0.2
            }
        }
    };

    return (
        <SectionWrapper
            id="projects"
            title="Featured Projects"
            subtitle="A selection of projects that showcase my skills and passion for development"
            gradient
        >
            {/* Filter Tabs */}
            <motion.div
                style={{
                    display: 'flex',
                    flexWrap: 'wrap',
                    justifyContent: 'center',
                    gap: '12px',
                    marginBottom: '48px',
                }}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
            >
                {filterCategories.map((category) => (
                    <motion.button
                        key={category.id}
                        onClick={() => setActiveFilter(category.id)}
                        style={{
                            padding: '10px 20px',
                            borderRadius: '9999px',
                            fontSize: '0.875rem',
                            fontWeight: 500,
                            border: activeFilter === category.id ? 'none' : '1px solid rgba(255, 255, 255, 0.1)',
                            background: activeFilter === category.id
                                ? 'linear-gradient(to right, var(--accent-start), var(--accent-end))'
                                : 'var(--bg-glass)',
                            color: activeFilter === category.id ? 'var(--text-primary)' : 'var(--text-secondary)',
                            cursor: 'pointer',
                            transition: 'all 0.3s ease',
                        }}
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                    >
                        {category.label}
                    </motion.button>
                ))}
            </motion.div>

            {/* Projects Grid */}
            <motion.div
                style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(1, 1fr)',
                    gap: '24px',
                }}
                className="projects-grid"
                variants={containerVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-50px" }}
            >
                <AnimatePresence mode="popLayout">
                    {filteredProjects.map((project) => (
                        <motion.div
                            key={project.id}
                            className="glass-card"
                            style={{
                                position: 'relative',
                                borderRadius: '16px',
                                overflow: 'hidden',
                            }}
                            variants={projectVariants}
                            layout
                            onMouseEnter={() => setHoveredProject(project.id)}
                            onMouseLeave={() => setHoveredProject(null)}
                        >
                            {/* Project Image/Placeholder */}
                            <div style={{
                                position: 'relative',
                                height: '192px',
                                overflow: 'hidden',
                            }}>
                                {/* Gradient Placeholder */}
                                <div style={{
                                    position: 'absolute',
                                    inset: 0,
                                    background: project.featured
                                        ? 'linear-gradient(135deg, rgba(99, 102, 241, 0.3), rgba(139, 92, 246, 0.3), rgba(236, 72, 153, 0.3))'
                                        : 'linear-gradient(135deg, var(--bg-secondary), var(--bg-primary))',
                                }} />

                                {/* Pattern overlay */}
                                <div
                                    style={{
                                        position: 'absolute',
                                        inset: 0,
                                        opacity: 0.1,
                                        backgroundImage: `radial-gradient(circle at 2px 2px, rgba(255,255,255,0.15) 1px, transparent 0)`,
                                        backgroundSize: '20px 20px',
                                    }}
                                />

                                {/* Featured Badge */}
                                {project.featured && (
                                    <div style={{
                                        position: 'absolute',
                                        top: '16px',
                                        left: '16px',
                                        padding: '6px 12px',
                                        background: 'linear-gradient(to right, #6366f1, #8b5cf6)',
                                        borderRadius: '9999px',
                                        fontSize: '0.75rem',
                                        fontWeight: 500,
                                        color: 'white',
                                    }}>
                                        Featured
                                    </div>
                                )}

                                {/* Hover Overlay */}
                                <motion.div
                                    style={{
                                        position: 'absolute',
                                        inset: 0,
                                        background: 'linear-gradient(to top, #0a0a0f, rgba(10, 10, 15, 0.8), transparent)',
                                        display: 'flex',
                                        alignItems: 'flex-end',
                                        justifyContent: 'center',
                                        paddingBottom: '16px',
                                        opacity: hoveredProject === project.id ? 1 : 0,
                                        transition: 'opacity 0.3s ease',
                                    }}
                                >
                                    <div style={{ display: 'flex', gap: '12px' }}>
                                        <motion.a
                                            href={project.liveUrl}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="glass-card"
                                            style={{
                                                padding: '12px',
                                                borderRadius: '9999px',
                                                display: 'flex',
                                                alignItems: 'center',
                                                justifyContent: 'center',
                                            }}
                                            whileHover={{ scale: 1.1, y: -2 }}
                                            whileTap={{ scale: 0.9 }}
                                        >
                                            <ExternalLink style={{ width: '20px', height: '20px', color: '#ffffff' }} />
                                        </motion.a>
                                        <motion.a
                                            href={project.githubUrl}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="glass-card"
                                            style={{
                                                padding: '12px',
                                                borderRadius: '9999px',
                                                display: 'flex',
                                                alignItems: 'center',
                                                justifyContent: 'center',
                                            }}
                                            whileHover={{ scale: 1.1, y: -2 }}
                                            whileTap={{ scale: 0.9 }}
                                        >
                                            <Github style={{ width: '20px', height: '20px', color: '#ffffff' }} />
                                        </motion.a>
                                    </div>
                                </motion.div>
                            </div>

                            {/* Project Info */}
                            <div style={{ padding: '24px' }}>
                                <div style={{
                                    display: 'flex',
                                    alignItems: 'flex-start',
                                    justifyContent: 'space-between',
                                    marginBottom: '12px',
                                }}>
                                    <h3 style={{
                                        fontFamily: "'Space Grotesk', system-ui, sans-serif",
                                        fontSize: '1.125rem',
                                        fontWeight: 600,
                                        color: 'var(--text-primary)',
                                    }}>
                                        {project.title}
                                    </h3>
                                    <motion.div
                                        animate={{
                                            x: hoveredProject === project.id ? 0 : -5,
                                            opacity: hoveredProject === project.id ? 1 : 0
                                        }}
                                    >
                                        <ArrowUpRight style={{ width: '20px', height: '20px', color: '#6366f1' }} />
                                    </motion.div>
                                </div>

                                <p style={{
                                    fontSize: '0.875rem',
                                    color: 'var(--text-secondary)',
                                    marginBottom: '16px',
                                    display: '-webkit-box',
                                    WebkitLineClamp: 2,
                                    WebkitBoxOrient: 'vertical',
                                    overflow: 'hidden',
                                }}>
                                    {project.description}
                                </p>

                                {/* Tech Stack */}
                                <div style={{
                                    display: 'flex',
                                    flexWrap: 'wrap',
                                    gap: '8px',
                                }}>
                                    {project.tech.slice(0, 4).map((tech) => (
                                        <span
                                            key={tech}
                                            style={{
                                                padding: '4px 10px',
                                                borderRadius: '6px',
                                                fontSize: '0.75rem',
                                                fontWeight: 500,
                                                background: 'linear-gradient(135deg, rgba(99, 102, 241, 0.15), rgba(139, 92, 246, 0.15))',
                                                color: 'rgba(255, 255, 255, 0.9)',
                                            }}
                                        >
                                            {tech}
                                        </span>
                                    ))}
                                    {project.tech.length > 4 && (
                                        <span style={{
                                            padding: '4px 10px',
                                            borderRadius: '6px',
                                            fontSize: '0.75rem',
                                            fontWeight: 500,
                                            color: 'var(--text-muted)',
                                        }}>
                                            +{project.tech.length - 4}
                                        </span>
                                    )}
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </AnimatePresence>
            </motion.div>

            {/* View All CTA */}
            <motion.div
                style={{
                    textAlign: 'center',
                    marginTop: '48px',
                }}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3 }}
            >
                <motion.a
                    href="https://github.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-secondary"
                    style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '8px',
                        textDecoration: 'none',
                    }}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                >
                    <Github style={{ width: '20px', height: '20px' }} />
                    View All on GitHub
                </motion.a>
            </motion.div>

            {/* Responsive Styles */}
            <style>{`
                @media (min-width: 768px) {
                    .projects-grid {
                        grid-template-columns: repeat(2, 1fr) !important;
                    }
                }
                @media (min-width: 1024px) {
                    .projects-grid {
                        grid-template-columns: repeat(3, 1fr) !important;
                    }
                }
            `}</style>
        </SectionWrapper>
    );
};

export default Projects;
