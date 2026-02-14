import React, { createContext, useState, useEffect, useContext } from 'react';
import * as SecureStore from 'expo-secure-store';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
    const [isLoading, setIsLoading] = useState(true);
    const [userToken, setUserToken] = useState(null);
    const [userData, setUserData] = useState(null);

    useEffect(() => {
        const loadStorageData = async () => {
            try {
                const token = await SecureStore.getItemAsync('userToken');
                const data = await SecureStore.getItemAsync('userData');
                if (token) {
                    setUserToken(token);
                    setUserData(JSON.parse(data));
                }
            } catch (e) {
                console.log('Error loading storage data', e);
            } finally {
                setIsLoading(false);
            }
        };

        loadStorageData();
    }, []);

    const signIn = (token, data) => {
        setUserToken(token);
        setUserData(data);
    };

    const signOut = () => {
        setUserToken(null);
        setUserData(null);
    };

    return (
        <AuthContext.Provider value={{ isLoading, userToken, userData, signIn, signOut }}>
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => useContext(AuthContext);
