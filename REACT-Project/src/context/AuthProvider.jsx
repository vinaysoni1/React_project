import React, { useState, useEffect, createContext } from 'react'
import { getLocalStorage } from '../utils/LocalStorage';
export const Authcontext = createContext();

const AuthProvider = ({ children }) => {
    // localStorage.clear()
    const [userData, setUserData] = useState({employees:[]})
    useEffect(() => {
        const { employees} = getLocalStorage();
        setUserData({employees :employees || []})
    }, [])

    return (
        <div>
            <Authcontext.Provider value={[userData,setUserData]}>
                {children}
            </Authcontext.Provider>
        </div>
    )
}

export default AuthProvider
