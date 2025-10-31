import React, { createContext, useContext, useState, useEffect } from 'react';

// 1. Create the context with a default value of null.
const AuthContext = createContext(null);

// 2. Create the AuthProvider component.
// This component will wrap your application and provide the authentication state.
export const AuthProvider = ({ children }) => {
    // State to hold the current user's data (including token and role).
    const [user, setUser] = useState(null);

    // On initial load, check localStorage to see if the user is already logged in.
    useEffect(() => {
        try {
            // Prefer the new key
            let stored = localStorage.getItem('user');
            // Backward compatibility: migrate from older key if present
            if (!stored) {
                const legacy = localStorage.getItem('av_user');
                if (legacy) {
                    stored = legacy;
                    try { localStorage.setItem('user', legacy); } catch {}
                }
            }
            if (stored) {
                setUser(JSON.parse(stored));
            }
        } catch (error) {
            console.error("Failed to parse user from localStorage", error);
            localStorage.removeItem('user');
            localStorage.removeItem('av_user');
        }
    }, []);

    // Function to handle user login.
    const login = (userData) => {
        // Persist to both keys for compatibility
        const serialized = JSON.stringify(userData);
        try { localStorage.setItem('user', serialized); } catch {}
        try { localStorage.setItem('av_user', serialized); } catch {}
        setUser(userData);
    };

    // Function to handle user logout.
    const logout = () => {
        try { localStorage.removeItem('user'); } catch {}
        try { localStorage.removeItem('av_user'); } catch {}
        setUser(null);
    };

    // The value provided to consuming components.
    const value = {
        user,
        login,
        logout
    };

    return (
        <AuthContext.Provider value={value}>
            {children}
        </AuthContext.Provider>
    );
};

// 3. Create a custom hook for easy access to the context.
export const useAuth = () => {
    return useContext(AuthContext);
};