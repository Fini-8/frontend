import React, { createContext, useContext, useEffect, useState } from 'react';
import { useColorScheme } from 'react-native';

type ColorScheme = 'light' | 'dark';

interface ThemeContextType {
    isDarkMode: boolean;
    colorScheme: ColorScheme;
    toggleDarkMode: () => void;
    colors: {
        background: string;
        surface: string;
        text: string;
        textSecondary: string;
        border: string;
        primary: string;
        primaryLight: string;
        success: string;
        successLight: string;
    };
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export function ThemeProvider({ children }: { children: React.ReactNode }) {
    const systemColorScheme = useColorScheme();
    const [isDarkMode, setIsDarkMode] = useState(systemColorScheme === 'dark');

    useEffect(() => {
        setIsDarkMode(systemColorScheme === 'dark');
    }, [systemColorScheme]);

    const colorScheme: ColorScheme = isDarkMode ? 'dark' : 'light';

    const colors = isDarkMode
        ? {
            background: '#0f0f0f',
            surface: '#1a1a1a',
            text: '#ffffff',
            textSecondary: '#a0a0a0',
            border: '#333333',
            primary: '#ec4899',
            primaryLight: '#be123c',
            success: '#10b981',
            successLight: '#065f46',
        }
        : {
            background: '#ffffff',
            surface: '#f9fafb',
            text: '#000000',
            textSecondary: '#6b7280',
            border: '#e5e7eb',
            primary: '#ec4899',
            primaryLight: '#fbcfe8',
            success: '#10b981',
            successLight: '#d1fae5',
        };

    const toggleDarkMode = () => {
        setIsDarkMode(!isDarkMode);
    };

    return (
        <ThemeContext.Provider value={{ isDarkMode, colorScheme, toggleDarkMode, colors }}>
            {children}
        </ThemeContext.Provider>
    );
}

export function useTheme(): ThemeContextType {
    const context = useContext(ThemeContext);
    if (!context) {
        throw new Error('useTheme must be used within ThemeProvider');
    }
    return context;
}
