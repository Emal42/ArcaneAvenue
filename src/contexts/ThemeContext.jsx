import { createContext, useState, useContext } from 'react';

export const ThemeContext = createContext();

export function ThemeProvider({ children }) {
    const [theme, setTheme] = useState(
        localStorage.getItem('theme') || 'dark-theme'
    );

    function toggleTheme() {
        if (theme === 'light-theme') {
            setTheme('dark-theme');
            localStorage.setItem('theme', 'dark-theme');
        } else {
            setTheme('light-theme');
            localStorage.setItem('theme', 'light-theme');
        }
    }
    return (
        <ThemeContext.Provider value={{ theme, toggleTheme }}>
            {children}
        </ThemeContext.Provider>
    );
}


export function useTheme() {
    return useContext(ThemeContext);
}