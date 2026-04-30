import React from 'react';
import { Link } from 'react-router-dom';
import MainHeader from './MainHeader';
import NavLinks from './NavLinks';
import './MainNavigation.css';

function MainNavigation() {
    return (
        <MainHeader>
            <h1 className="main-navigation__title">
                <Link to="/">Миний Газрууд</Link>
            </h1>
            <nav className="main-navigation__header-nav">
                <NavLinks />
            </nav>
        </MainHeader>
    );
}

export default MainNavigation;
