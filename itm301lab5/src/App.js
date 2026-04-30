import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, AuthContext } from './context/AuthContext';
import MainNavigation from './components/Navigation/MainNavigation';
import Users from './pages/Users';              
import UserPlaces from './pages/UserPlaces';    
import Auth from './pages/Auth';                
import NewPlace from './pages/NewPlace';        
import UpdatePlace from './pages/UpdatePlace'; 


function AppContent() {
    var auth = React.useContext(AuthContext);
    if (auth.isLoggedIn) {
        return (
            <Router>
                <div className="app-container">
                    <MainNavigation />
                    <main>
                        <Routes>
                            <Route path="/" element={<Users />} />
                            <Route path="/:uid/places" element={<UserPlaces />} />
                            <Route path="/places/new" element={<NewPlace />} />
                            <Route path="/places/:pid" element={<UpdatePlace />} />
                            <Route path="*" element={<Navigate to="/" replace />} />
                        </Routes>
                    </main>
                </div>
            </Router>
        );
    }

    return (
        <Router>
            <div className="app-container">
                <MainNavigation />
                <main>
                    <Routes>
                        <Route path="/" element={<Users />} />
                        <Route path="/:uid/places" element={<UserPlaces />} />
                        <Route path="/authenticate" element={<Auth />} />
                        <Route path="*" element={<Navigate to="/authenticate" replace />} />
                    </Routes>
                </main>
            </div>
        </Router>
    );
}


function App() {
    return (
        <AuthProvider>
            <AppContent />
        </AuthProvider>
    );
}

export default App;
