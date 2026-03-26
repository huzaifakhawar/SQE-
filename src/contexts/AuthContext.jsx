import { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const token = localStorage.getItem('fyp_token');
        const userData = localStorage.getItem('fyp_user');
        if (token && userData) {
            try { setUser(JSON.parse(userData)); } catch { localStorage.clear(); }
        }
        setLoading(false);
    }, []);

    const login = (token, userData) => {
        localStorage.setItem('fyp_token', token);
        localStorage.setItem('fyp_user', JSON.stringify(userData));
        setUser(userData);
    };

    const logout = () => {
        localStorage.removeItem('fyp_token');
        localStorage.removeItem('fyp_user');
        setUser(null);
    };

    return (
        <AuthContext.Provider value={{ user, loading, login, logout }}>
            {!loading && children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => useContext(AuthContext);
export default AuthContext;
