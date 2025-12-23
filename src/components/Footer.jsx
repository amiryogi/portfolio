import { motion } from 'framer-motion';
import { Link } from 'react-scroll';
import { ArrowUp, Heart, Github, Linkedin, Twitter, Dribbble } from 'lucide-react';
import { personalInfo, navLinks } from '../data/portfolio';

const Footer = () => {
    const currentYear = new Date().getFullYear();

    const socialLinks = [
        { icon: Github, href: personalInfo.social.github, label: 'GitHub' },
        { icon: Linkedin, href: personalInfo.social.linkedin, label: 'LinkedIn' },
        { icon: Twitter, href: personalInfo.social.twitter, label: 'Twitter' },
        { icon: Dribbble, href: personalInfo.social.dribbble, label: 'Dribbble' }
    ];

    return (
        <footer style={{
            position: 'relative',
            background: 'var(--bg-secondary)',
            borderTop: '1px solid var(--border-glass)',
        }}>
            {/* Background Decoration */}
            <div style={{
                position: 'absolute',
                inset: 0,
                overflow: 'hidden',
                pointerEvents: 'none',
            }}>
                <div style={{
                    position: 'absolute',
                    bottom: 0,
                    left: '25%',
                    width: '320px',
                    height: '320px',
                    background: 'rgba(99, 102, 241, 0.05)',
                    borderRadius: '50%',
                    filter: 'blur(100px)',
                }} />
                <div style={{
                    position: 'absolute',
                    bottom: 0,
                    right: '25%',
                    width: '320px',
                    height: '320px',
                    background: 'rgba(139, 92, 246, 0.05)',
                    borderRadius: '50%',
                    filter: 'blur(100px)',
                }} />
            </div>

            <div style={{
                position: 'relative',
                maxWidth: '1280px',
                margin: '0 auto',
                padding: '0 24px',
            }}>
                {/* Main Footer Content */}
                <div
                    style={{
                        padding: '48px 0',
                        display: 'grid',
                        gridTemplateColumns: '1fr',
                        gap: '32px',
                        alignItems: 'center',
                    }}
                    className="footer-grid"
                >
                    {/* Logo & Tagline */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        style={{ textAlign: 'center' }}
                        className="footer-logo"
                    >
                        <Link
                            to="hero"
                            spy={true}
                            smooth={true}
                            duration={500}
                            style={{ cursor: 'pointer' }}
                        >
                            <span
                                className="gradient-text"
                                style={{
                                    fontFamily: "'Space Grotesk', system-ui, sans-serif",
                                    fontSize: '1.875rem',
                                    fontWeight: 700,
                                }}
                            >
                                ABS
                            </span>
                        </Link>
                        <p style={{
                            marginTop: '12px',
                            color: 'var(--text-secondary)',
                            fontSize: '0.875rem',
                            maxWidth: '320px',
                            margin: '12px auto 0',
                        }}>
                            Building digital experiences that make a difference.
                            Let's create something amazing together.
                        </p>
                    </motion.div>

                    {/* Quick Links */}
                    <motion.div
                        style={{
                            display: 'flex',
                            flexWrap: 'wrap',
                            justifyContent: 'center',
                            gap: '24px',
                        }}
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.1 }}
                    >
                        {navLinks.slice(0, 4).map((link) => (
                            <Link
                                key={link.to}
                                to={link.to}
                                spy={true}
                                smooth={true}
                                duration={500}
                                offset={-80}
                                style={{
                                    fontSize: '0.875rem',
                                    color: 'var(--text-secondary)',
                                    cursor: 'pointer',
                                    transition: 'color 0.3s ease',
                                    textDecoration: 'none',
                                }}
                                onMouseEnter={(e) => e.target.style.color = 'var(--text-primary)'}
                                onMouseLeave={(e) => e.target.style.color = 'var(--text-secondary)'}
                            >
                                {link.name}
                            </Link>
                        ))}
                    </motion.div>

                    {/* Social Links */}
                    <motion.div
                        style={{
                            display: 'flex',
                            justifyContent: 'center',
                            gap: '12px',
                        }}
                        className="footer-social"
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.2 }}
                    >
                        {socialLinks.map((social) => (
                            <motion.a
                                key={social.label}
                                href={social.href}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="glass-card"
                                style={{
                                    width: '40px',
                                    height: '40px',
                                    borderRadius: '8px',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    color: 'var(--text-secondary)',
                                    transition: 'all 0.3s ease',
                                }}
                                whileHover={{ y: -3, scale: 1.1, color: 'var(--text-primary)' }}
                                whileTap={{ scale: 0.95 }}
                                aria-label={social.label}
                            >
                                <social.icon style={{ width: '16px', height: '16px' }} />
                            </motion.a>
                        ))}
                    </motion.div>
                </div>

                {/* Divider */}
                <div style={{
                    height: '1px',
                    background: 'linear-gradient(to right, transparent, var(--border-glass), transparent)',
                }} />

                {/* Bottom Bar */}
                <div style={{
                    padding: '24px 0',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: '16px',
                }}
                    className="footer-bottom"
                >
                    <motion.p
                        style={{
                            fontSize: '0.875rem',
                            color: 'var(--text-muted)',
                            display: 'flex',
                            alignItems: 'center',
                            gap: '4px',
                        }}
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        viewport={{ once: true }}
                    >
                        © {currentYear} {personalInfo.name}. Made with
                        <Heart style={{
                            width: '16px',
                            height: '16px',
                            color: '#ef4444',
                            margin: '0 4px',
                            animation: 'pulse 2s infinite',
                        }} />
                        and lots of coffee.
                    </motion.p>

                    {/* Back to Top */}
                    <Link
                        to="hero"
                        spy={true}
                        smooth={true}
                        duration={800}
                        style={{ cursor: 'pointer' }}
                    >
                        <motion.button
                            style={{
                                display: 'flex',
                                alignItems: 'center',
                                gap: '8px',
                                fontSize: '0.875rem',
                                color: 'var(--text-secondary)',
                                background: 'transparent',
                                border: 'none',
                                cursor: 'pointer',
                                transition: 'color 0.3s ease',
                            }}
                            whileHover={{ y: -2, color: 'var(--text-primary)' }}
                        >
                            Back to top
                            <motion.span
                                className="glass-card"
                                style={{
                                    width: '32px',
                                    height: '32px',
                                    borderRadius: '8px',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    transition: 'background 0.3s ease',
                                }}
                                animate={{ y: [0, -3, 0] }}
                                transition={{ duration: 2, repeat: Infinity }}
                            >
                                <ArrowUp style={{ width: '16px', height: '16px' }} />
                            </motion.span>
                        </motion.button>
                    </Link>
                </div>
            </div>

            {/* Animations */}
            <style>{`
                @keyframes pulse {
                    0%, 100% { transform: scale(1); }
                    50% { transform: scale(1.1); }
                }
                @media (min-width: 768px) {
                    .footer-grid {
                        grid-template-columns: 1fr 1fr 1fr !important;
                    }
                    .footer-logo {
                        text-align: left !important;
                    }
                    .footer-logo p {
                        margin: 12px 0 0 !important;
                    }
                    .footer-social {
                        justify-content: flex-end !important;
                    }
                    .footer-bottom {
                        flex-direction: row !important;
                    }
                }
            `}</style>
        </footer>
    );
};

export default Footer;
