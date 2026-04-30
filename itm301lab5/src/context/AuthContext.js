import React, { createContext, useState } from 'react';
export var AuthContext = createContext();

export function AuthProvider(props) {
    var [isLoggedIn, setIsLoggedIn] = useState(false); // Нэвтэрсэн эсэх
    var [userId, setUserId] = useState(null)          // Хэрэглэгчийн ID

    function login(uid) { // Нэвтрэх
        setIsLoggedIn(true);  
        setUserId(uid);       
    }

    function logout() {   // Гарах
        setIsLoggedIn(false);   
        setUserId(null);       
    }
    return (
        <AuthContext.Provider value={{ isLoggedIn, userId, login, logout }}>
            {props.children}
        </AuthContext.Provider>
    );
}
