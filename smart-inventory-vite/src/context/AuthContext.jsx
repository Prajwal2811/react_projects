import { createContext, useState } from "react";
import { useNavigate } from "react-router-dom";
import { loginUser } from "../api/api";


export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
    const [user, setUser ] = useState(null);
    const navigate = useNavigate();

    const login = async (email, password) => {
        const response = await loginUser(email, password);
        if (response.data) {
            setUser(response.data);
            navigate("/dashboard");
        }
    };

    const logout = () => {
        setUser(null);
        navigate("/");
    };

    return (
        <AuthContext.Provider value={{ user, login, logout }}>
            {children}
        </AuthContext.Provider>
    );
};
