import { useState, useEffect } from 'react';
import { Link } from 'react-scroll';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Sun, Moon } from 'lucide-react';
import { navLinks } from '../data/portfolio';
import { useTheme } from '../context/ThemeContext';
import amirImage from '../assets/amir.jpg';

const Navbar = () => {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const [activeSection, setActiveSection] = useState('hero');
    const { isDarkMode, toggleTheme } = useTheme();

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 50);
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const toggleMobileMenu = () => {
        setIsMobileMenuOpen(!isMobileMenuOpen);
    };

    const closeMobileMenu = () => {
        setIsMobileMenuOpen(false);
    };

    const navVariants = {
        hidden: { y: -100, opacity: 0 },
        visible: {
            y: 0,
            opacity: 1,
            transition: {
                duration: 0.5,
                ease: "easeOut"
            }
        }
    };

    const mobileMenuVariants = {
        hidden: {
            opacity: 0,
            x: "100%"
        },
        visible: {
            opacity: 1,
            x: 0,
            transition: {
                duration: 0.3,
                ease: "easeOut"
            }
        },
        exit: {
            opacity: 0,
            x: "100%",
            transition: {
                duration: 0.2,
                ease: "easeIn"
            }
        }
    };

    const linkVariants = {
        hidden: { opacity: 0, x: 20 },
        visible: (i) => ({
            opacity: 1,
            x: 0,
            transition: {
                delay: i * 0.1,
                duration: 0.3
            }
        })
    };

    return (
        <motion.nav
            style={{
                position: 'fixed',
                top: 0,
                left: 0,
                right: 0,
                zIndex: 50,
                transition: 'all 0.3s ease',
                padding: isScrolled ? '12px 0' : '20px 0',
                background: isScrolled
                    ? 'var(--bg-glass)'
                    : 'transparent',
                backdropFilter: isScrolled ? 'blur(12px)' : 'none',
                WebkitBackdropFilter: isScrolled ? 'blur(12px)' : 'none',
                borderBottom: isScrolled ? '1px solid var(--border-glass)' : 'none',
            }}
            variants={navVariants}
            initial="hidden"
            animate="visible"
        >
            <div style={{
                maxWidth: '1280px',
                margin: '0 auto',
                padding: '0 24px',
            }}>
                <div style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                }}>
                    <Link
                        to="hero"
                        spy={true}
                        smooth={true}
                        duration={500}
                        style={{ cursor: 'pointer', textDecoration: 'none' }}
                    >
                        <motion.div
                            style={{
                                display: 'flex',
                                alignItems: 'center',
                                gap: '12px',
                                fontSize: '1.75rem',
                                fontWeight: 700,
                                fontFamily: "'Space Grotesk', system-ui, sans-serif",
                            }}
                            initial="initial"
                            whileHover="hover"
                        >
                            {/* Profile Image */}
                            <motion.div
                                style={{
                                    width: '32px',
                                    height: '32px',
                                    borderRadius: '50%',
                                    overflow: 'hidden',
                                    border: '2px solid var(--accent-start)',
                                }}
                                variants={{
                                    initial: { scale: 1 },
                                    hover: { scale: 1.1 }
                                }}
                            >
                                <img
                                    src={amirImage}
                                    alt="Amir"
                                    style={{
                                        width: '100%',
                                        height: '100%',
                                        objectFit: 'cover'
                                    }}
                                />
                            </motion.div>

                            <div style={{ display: 'flex' }}>
                                {['A', 'B', 'S'].map((letter, index) => (
                                    <motion.span
                                        key={index}
                                        className="gradient-text"
                                        variants={{
                                            initial: { y: 0 },
                                            hover: {
                                                y: -5,
                                                transition: {
                                                    duration: 0.3,
                                                    ease: "easeOut"
                                                }
                                            }
                                        }}
                                        transition={{
                                            delay: index * 0.1,
                                            type: "spring",
                                            stiffness: 300
                                        }}
                                    >
                                        {letter}
                                    </motion.span>
                                ))}
                            </div>
                        </motion.div>
                    </Link>

                    {/* Desktop Navigation */}
                    <div style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '32px',
                    }}
                        className="desktop-nav"
                    >
                        {navLinks.map((link) => (
                            <Link
                                key={link.to}
                                to={link.to}
                                spy={true}
                                smooth={true}
                                duration={500}
                                offset={-80}
                                onSetActive={() => setActiveSection(link.to)}
                                style={{
                                    position: 'relative',
                                    cursor: 'pointer',
                                }}
                            >
                                <motion.span
                                    style={{
                                        fontSize: '0.875rem',
                                        fontWeight: 500,
                                        color: activeSection === link.to
                                            ? 'var(--text-primary)'
                                            : 'var(--text-secondary)',
                                        transition: 'color 0.3s ease',
                                    }}
                                    whileHover={{ y: -2, color: 'var(--text-primary)' }}
                                    whileTap={{ y: 0 }}
                                >
                                    {link.name}
                                </motion.span>
                                {activeSection === link.to && (
                                    <motion.div
                                        style={{
                                            position: 'absolute',
                                            bottom: '-4px',
                                            left: 0,
                                            right: 0,
                                            height: '2px',
                                            background: 'linear-gradient(to right, var(--accent-start), var(--accent-end))',
                                            borderRadius: '2px',
                                        }}
                                        layoutId="activeSection"
                                        transition={{ type: "spring", stiffness: 380, damping: 30 }}
                                    />
                                )}
                            </Link>
                        ))}
                    </div>

                    {/* Actions Group (Desktop) */}
                    <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }} className="desktop-nav">
                        {/* Theme Toggle Button */}
                        <motion.button
                            onClick={toggleTheme}
                            style={{
                                background: 'var(--bg-glass)',
                                border: '1px solid var(--border-glass)',
                                color: 'var(--text-primary)',
                                padding: '10px',
                                borderRadius: '12px',
                                cursor: 'pointer',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                            }}
                            whileHover={{ scale: 1.05, background: 'var(--bg-card)' }}
                            whileTap={{ scale: 0.95 }}
                            aria-label="Toggle Theme"
                        >
                            {isDarkMode ? <Sun size={20} /> : <Moon size={20} />}
                        </motion.button>

                        <Link
                            to="contact"
                            spy={true}
                            smooth={true}
                            duration={500}
                            offset={-80}
                        >
                            <motion.button
                                className="btn-primary"
                                style={{ fontSize: '0.875rem' }}
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                            >
                                <span>Let's Talk</span>
                            </motion.button>
                        </Link>
                    </div>

                    {/* Actions Group (Mobile) */}
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }} className="mobile-nav">
                        {/* Theme Toggle Button Mobile */}
                        <motion.button
                            onClick={toggleTheme}
                            style={{
                                background: 'var(--bg-glass)',
                                border: '1px solid var(--border-glass)',
                                color: 'var(--text-primary)',
                                padding: '8px',
                                borderRadius: '10px',
                                cursor: 'pointer',
                            }}
                            whileTap={{ scale: 0.9 }}
                        >
                            {isDarkMode ? <Sun size={20} /> : <Moon size={20} />}
                        </motion.button>

                        <motion.button
                            style={{
                                padding: '8px',
                                color: 'var(--text-primary)',
                                background: 'transparent',
                                border: 'none',
                                cursor: 'pointer',
                            }}
                            onClick={toggleMobileMenu}
                            whileTap={{ scale: 0.9 }}
                            aria-label="Toggle menu"
                        >
                            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
                        </motion.button>
                    </div>
                </div>
            </div>

            {/* Mobile Menu */}
            <AnimatePresence>
                {isMobileMenuOpen && (
                    <motion.div
                        style={{
                            position: 'fixed',
                            inset: 0,
                            zIndex: 40,
                        }}
                        className="mobile-nav"
                        variants={mobileMenuVariants}
                        initial="hidden"
                        animate="visible"
                        exit="exit"
                    >
                        <div style={{
                            position: 'absolute',
                            inset: 0,
                            background: 'var(--bg-primary)',
                            backdropFilter: 'blur(20px)',
                            opacity: 0.98,
                        }}>
                            <div style={{
                                display: 'flex',
                                flexDirection: 'column',
                                alignItems: 'center',
                                justifyContent: 'center',
                                height: '100%',
                                gap: '32px',
                            }}>
                                {navLinks.map((link, i) => (
                                    <motion.div
                                        key={link.to}
                                        custom={i}
                                        variants={linkVariants}
                                        initial="hidden"
                                        animate="visible"
                                    >
                                        <Link
                                            to={link.to}
                                            spy={true}
                                            smooth={true}
                                            duration={500}
                                            offset={-80}
                                            onClick={closeMobileMenu}
                                            className={activeSection === link.to ? 'gradient-text' : ''}
                                            style={{
                                                fontSize: '1.5rem',
                                                fontWeight: 600,
                                                cursor: 'pointer',
                                                color: activeSection === link.to ? undefined : 'var(--text-secondary)',
                                                transition: 'color 0.3s ease',
                                            }}
                                        >
                                            {link.name}
                                        </Link>
                                    </motion.div>
                                ))}
                                <motion.div
                                    custom={navLinks.length}
                                    variants={linkVariants}
                                    initial="hidden"
                                    animate="visible"
                                    style={{ display: 'flex', flexDirection: 'column', gap: '16px', alignItems: 'center' }}
                                >
                                    <Link
                                        to="contact"
                                        spy={true}
                                        smooth={true}
                                        duration={500}
                                        offset={-80}
                                        onClick={closeMobileMenu}
                                    >
                                        <button className="btn-primary">
                                            <span>Let's Talk</span>
                                        </button>
                                    </Link>
                                </motion.div>
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Responsive Styles */}
            <style>{`
                .desktop-nav {
                    display: flex;
                }
                .mobile-nav {
                    display: none;
                }
                @media (max-width: 768px) {
                    .desktop-nav {
                        display: none !important;
                    }
                    .mobile-nav {
                        display: flex !important;
                    }
                }
            `}</style>
        </motion.nav>
    );
};

export default Navbar;
