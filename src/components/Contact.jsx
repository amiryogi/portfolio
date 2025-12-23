import { useState } from 'react';
import { motion } from 'framer-motion';
import { useForm } from 'react-hook-form';
import emailjs from '@emailjs/browser';
import { Send, Mail, Phone, MapPin, Github, Linkedin, Twitter, CheckCircle, AlertCircle } from 'lucide-react';
import SectionWrapper from './SectionWrapper';
import { personalInfo } from '../data/portfolio';

const Contact = () => {
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [submitStatus, setSubmitStatus] = useState(null);

    const {
        register,
        handleSubmit,
        reset,
        formState: { errors }
    } = useForm();

    const onSubmit = async (data) => {
        setIsSubmitting(true);
        setSubmitStatus(null);

        try {
            await emailjs.send(
                import.meta.env.VITE_EMAILJS_SERVICE_ID,
                import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
                {
                    from_name: data.name,
                    from_email: data.email,
                    subject: data.subject,
                    message: data.message,
                },
                import.meta.env.VITE_EMAILJS_PUBLIC_KEY
            );
            setSubmitStatus('success');
            reset();
        } catch (error) {
            console.error('Email send failed:', error);
            setSubmitStatus('error');
        } finally {
            setIsSubmitting(false);
            setTimeout(() => setSubmitStatus(null), 5000);
        }
    };

    const contactInfo = [
        { icon: Mail, label: 'Email', value: personalInfo.email, href: `mailto:${personalInfo.email}` },
        { icon: Phone, label: 'Phone', value: personalInfo.phone, href: `tel:${personalInfo.phone}` },
        { icon: MapPin, label: 'Location', value: personalInfo.location, href: '#' }
    ];

    const socialLinks = [
        { icon: Github, href: personalInfo.social.github, label: 'GitHub' },
        { icon: Linkedin, href: personalInfo.social.linkedin, label: 'LinkedIn' },
        { icon: Twitter, href: personalInfo.social.twitter, label: 'Twitter' }
    ];

    const inputStyles = {
        width: '100%',
        padding: '12px 16px',
        background: 'var(--bg-secondary)',
        border: '1px solid var(--border-glass)',
        borderRadius: '12px',
        color: 'var(--text-primary)',
        fontSize: '1rem',
        outline: 'none',
        transition: 'border-color 0.3s ease',
    };

    const inputErrorStyles = {
        ...inputStyles,
        borderColor: '#ef4444',
    };

    return (
        <SectionWrapper
            id="contact"
            title="Get In Touch"
            subtitle="Have a project in mind or just want to chat? Feel free to reach out!"
            gradient
        >
            <div
                style={{
                    display: 'grid',
                    gridTemplateColumns: '1fr',
                    gap: '48px',
                }}
                className="contact-grid"
            >
                {/* Contact Info */}
                <motion.div
                    style={{
                        display: 'flex',
                        flexDirection: 'column',
                        gap: '32px',
                    }}
                    initial={{ opacity: 0, x: -30 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5 }}
                >
                    <div>
                        <h3 style={{
                            fontFamily: "'Space Grotesk', system-ui, sans-serif",
                            fontSize: '1.5rem',
                            fontWeight: 600,
                            color: 'var(--text-primary)',
                            marginBottom: '16px',
                        }}>
                            Let's work together
                        </h3>
                        <p style={{ color: 'var(--text-secondary)' }}>
                            I'm always open to discussing new projects, creative ideas,
                            or opportunities to be part of your vision.
                        </p>
                    </div>

                    {/* Contact Details */}
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                        {contactInfo.map((item, index) => (
                            <motion.a
                                key={item.label}
                                href={item.href}
                                className="glass-card glass-card-hover"
                                style={{
                                    display: 'flex',
                                    alignItems: 'center',
                                    gap: '16px',
                                    padding: '16px',
                                    borderRadius: '12px',
                                    textDecoration: 'none',
                                }}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.1 }}
                                whileHover={{ x: 5 }}
                            >
                                <div style={{
                                    width: '48px',
                                    height: '48px',
                                    borderRadius: '12px',
                                    background: 'linear-gradient(135deg, #6366f1, #8b5cf6)',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    transition: 'transform 0.3s ease',
                                }}>
                                    <item.icon style={{ width: '20px', height: '20px', color: '#ffffff' }} />
                                </div>
                                <div>
                                    <p style={{ fontSize: '0.875rem', color: 'var(--text-muted)' }}>{item.label}</p>
                                    <p style={{ color: 'var(--text-primary)', fontWeight: 500 }}>{item.value}</p>
                                </div>
                            </motion.a>
                        ))}
                    </div>

                    {/* Social Links */}
                    <div>
                        <p style={{ fontSize: '0.875rem', color: 'var(--text-muted)', marginBottom: '16px' }}>
                            Find me on social media
                        </p>
                        <div style={{ display: 'flex', gap: '12px' }}>
                            {socialLinks.map((social, index) => (
                                <motion.a
                                    key={social.label}
                                    href={social.href}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="glass-card"
                                    style={{
                                        width: '48px',
                                        height: '48px',
                                        borderRadius: '12px',
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'center',
                                        color: 'var(--text-secondary)',
                                        transition: 'all 0.3s ease',
                                    }}
                                    whileHover={{ y: -3, scale: 1.05, color: 'var(--text-primary)' }}
                                    whileTap={{ scale: 0.95 }}
                                    initial={{ opacity: 0, scale: 0.8 }}
                                    whileInView={{ opacity: 1, scale: 1 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: 0.3 + index * 0.1 }}
                                    aria-label={social.label}
                                >
                                    <social.icon style={{ width: '20px', height: '20px' }} />
                                </motion.a>
                            ))}
                        </div>
                    </div>
                </motion.div>

                {/* Contact Form */}
                <motion.div
                    initial={{ opacity: 0, x: 30 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5 }}
                >
                    <form
                        onSubmit={handleSubmit(onSubmit)}
                        className="glass-card"
                        style={{
                            borderRadius: '16px',
                            padding: '32px',
                            display: 'flex',
                            flexDirection: 'column',
                            gap: '24px',
                        }}
                    >
                        <div style={{
                            display: 'grid',
                            gridTemplateColumns: 'repeat(1, 1fr)',
                            gap: '24px',
                        }}
                            className="form-row"
                        >
                            {/* Name Input */}
                            <div>
                                <label style={{
                                    display: 'block',
                                    fontSize: '0.875rem',
                                    color: 'var(--text-secondary)',
                                    marginBottom: '8px',
                                }}>
                                    Your Name
                                </label>
                                <input
                                    type="text"
                                    {...register('name', { required: 'Name is required' })}
                                    style={errors.name ? inputErrorStyles : inputStyles}
                                    placeholder="Amir"
                                    onFocus={(e) => e.target.style.borderColor = '#6366f1'}
                                    onBlur={(e) => e.target.style.borderColor = errors.name ? '#ef4444' : 'rgba(255, 255, 255, 0.1)'}
                                />
                                {errors.name && (
                                    <p style={{ color: '#f87171', fontSize: '0.75rem', marginTop: '4px' }}>
                                        {errors.name.message}
                                    </p>
                                )}
                            </div>

                            {/* Email Input */}
                            <div>
                                <label style={{
                                    display: 'block',
                                    fontSize: '0.875rem',
                                    color: 'var(--text-secondary)',
                                    marginBottom: '8px',
                                }}>
                                    Your Email
                                </label>
                                <input
                                    type="email"
                                    {...register('email', {
                                        required: 'Email is required',
                                        pattern: {
                                            value: /^\S+@\S+$/i,
                                            message: 'Invalid email address'
                                        }
                                    })}
                                    style={errors.email ? inputErrorStyles : inputStyles}
                                    placeholder="amir@example.com"
                                    onFocus={(e) => e.target.style.borderColor = '#6366f1'}
                                    onBlur={(e) => e.target.style.borderColor = errors.email ? '#ef4444' : 'rgba(255, 255, 255, 0.1)'}
                                />
                                {errors.email && (
                                    <p style={{ color: '#f87171', fontSize: '0.75rem', marginTop: '4px' }}>
                                        {errors.email.message}
                                    </p>
                                )}
                            </div>
                        </div>

                        {/* Subject Input */}
                        <div>
                            <label style={{
                                display: 'block',
                                fontSize: '0.875rem',
                                color: 'var(--text-secondary)',
                                marginBottom: '8px',
                            }}>
                                Subject
                            </label>
                            <input
                                type="text"
                                {...register('subject', { required: 'Subject is required' })}
                                style={errors.subject ? inputErrorStyles : inputStyles}
                                placeholder="Project Inquiry"
                                onFocus={(e) => e.target.style.borderColor = '#6366f1'}
                                onBlur={(e) => e.target.style.borderColor = errors.subject ? '#ef4444' : 'rgba(255, 255, 255, 0.1)'}
                            />
                            {errors.subject && (
                                <p style={{ color: '#f87171', fontSize: '0.75rem', marginTop: '4px' }}>
                                    {errors.subject.message}
                                </p>
                            )}
                        </div>

                        {/* Message Input */}
                        <div>
                            <label style={{
                                display: 'block',
                                fontSize: '0.875rem',
                                color: 'var(--text-secondary)',
                                marginBottom: '8px',
                            }}>
                                Message
                            </label>
                            <textarea
                                {...register('message', { required: 'Message is required' })}
                                rows={5}
                                style={{
                                    ...inputStyles,
                                    ...(errors.message ? { borderColor: '#ef4444' } : {}),
                                    resize: 'none',
                                }}
                                placeholder="Tell me about your project..."
                                onFocus={(e) => e.target.style.borderColor = '#6366f1'}
                                onBlur={(e) => e.target.style.borderColor = errors.message ? '#ef4444' : 'rgba(255, 255, 255, 0.1)'}
                            />
                            {errors.message && (
                                <p style={{ color: '#f87171', fontSize: '0.75rem', marginTop: '4px' }}>
                                    {errors.message.message}
                                </p>
                            )}
                        </div>

                        {/* Submit Button */}
                        <motion.button
                            type="submit"
                            className="btn-primary"
                            style={{
                                width: '100%',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                gap: '8px',
                            }}
                            whileHover={{ scale: 1.02 }}
                            whileTap={{ scale: 0.98 }}
                            disabled={isSubmitting}
                        >
                            {isSubmitting ? (
                                <>
                                    <div style={{
                                        width: '20px',
                                        height: '20px',
                                        border: '2px solid rgba(255, 255, 255, 0.3)',
                                        borderTopColor: '#ffffff',
                                        borderRadius: '50%',
                                        animation: 'spin 1s linear infinite',
                                    }} />
                                    <span>Sending...</span>
                                </>
                            ) : (
                                <>
                                    <Send style={{ width: '20px', height: '20px' }} />
                                    <span>Send Message</span>
                                </>
                            )}
                        </motion.button>

                        {/* Status Messages */}
                        {submitStatus === 'success' && (
                            <motion.div
                                style={{
                                    display: 'flex',
                                    alignItems: 'center',
                                    gap: '8px',
                                    padding: '16px',
                                    background: 'rgba(34, 197, 94, 0.1)',
                                    border: '1px solid rgba(34, 197, 94, 0.3)',
                                    borderRadius: '12px',
                                    color: '#4ade80',
                                }}
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                            >
                                <CheckCircle style={{ width: '20px', height: '20px' }} />
                                <span>Message sent successfully! I'll get back to you soon.</span>
                            </motion.div>
                        )}

                        {submitStatus === 'error' && (
                            <motion.div
                                style={{
                                    display: 'flex',
                                    alignItems: 'center',
                                    gap: '8px',
                                    padding: '16px',
                                    background: 'rgba(239, 68, 68, 0.1)',
                                    border: '1px solid rgba(239, 68, 68, 0.3)',
                                    borderRadius: '12px',
                                    color: '#f87171',
                                }}
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                            >
                                <AlertCircle style={{ width: '20px', height: '20px' }} />
                                <span>Failed to send message. Please try again or email me directly.</span>
                            </motion.div>
                        )}
                    </form>
                </motion.div>
            </div>

            {/* Responsive Styles */}
            <style>{`
                @keyframes spin {
                    to { transform: rotate(360deg); }
                }
                @media (min-width: 640px) {
                    .form-row {
                        grid-template-columns: repeat(2, 1fr) !important;
                    }
                }
                @media (min-width: 1024px) {
                    .contact-grid {
                        grid-template-columns: 2fr 3fr !important;
                    }
                }
            `}</style>
        </SectionWrapper>
    );
};

export default Contact;
