import { createContext, useContext, useState, useEffect } from 'react';

const ThemeContext = createContext();

export const useTheme = () => {
    const context = useContext(ThemeContext);
    if (!context) {
        throw new Error('useTheme must be used within a ThemeProvider');
    }
    return context;
};

export const ThemeProvider = ({ children }) => {
    const [isDarkMode, setIsDarkMode] = useState(() => {
        // Check localStorage first, default to dark mode
        const saved = localStorage.getItem('theme');
        return saved ? saved === 'dark' : true;
    });

    useEffect(() => {
        // Save preference to localStorage
        localStorage.setItem('theme', isDarkMode ? 'dark' : 'light');

        // Apply theme class to document
        document.documentElement.setAttribute('data-theme', isDarkMode ? 'dark' : 'light');
    }, [isDarkMode]);

    const toggleTheme = () => {
        setIsDarkMode(prev => !prev);
    };

    const theme = {
        isDarkMode,
        toggleTheme,
        colors: isDarkMode ? {
            bgPrimary: '#0a0a0f',
            bgSecondary: '#12121a',
            bgGlass: 'rgba(255, 255, 255, 0.05)',
            textPrimary: '#ffffff',
            textSecondary: '#a1a1aa',
            textMuted: '#71717a',
            borderGlass: 'rgba(255, 255, 255, 0.1)',
            accentStart: '#6366f1',
            accentEnd: '#8b5cf6',
            accentPink: '#ec4899',
        } : {
            bgPrimary: '#f8fafc',
            bgSecondary: '#ffffff',
            bgGlass: 'rgba(0, 0, 0, 0.03)',
            textPrimary: '#0f172a',
            textSecondary: '#475569',
            textMuted: '#94a3b8',
            borderGlass: 'rgba(0, 0, 0, 0.1)',
            accentStart: '#6366f1',
            accentEnd: '#8b5cf6',
            accentPink: '#ec4899',
        }
    };

    return (
        <ThemeContext.Provider value={theme}>
            {children}
        </ThemeContext.Provider>
    );
};

export default ThemeContext;
