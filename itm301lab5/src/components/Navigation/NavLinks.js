import React, { useContext } from 'react';
import { NavLink } from 'react-router-dom';
import { AuthContext } from '../../context/AuthContext';
import './NavLinks.css';

function NavLinks() {
    var auth = useContext(AuthContext);

    return (
        <ul className="nav-links">
            <li><NavLink to="/" end>БҮХ ХЭРЭГЛЭГЧИД</NavLink></li>

            {auth.isLoggedIn && <li><NavLink to={'/' + auth.userId + '/places'}>МИНИЙ ГАЗРУУД</NavLink></li>}

            {auth.isLoggedIn && <li><NavLink to="/places/new">ГАЗАР НЭМЭХ</NavLink></li>}

            {!auth.isLoggedIn && <li><NavLink to="/authenticate">НЭВТРЭХ</NavLink></li>}

            {auth.isLoggedIn && <li><button onClick={auth.logout}>ГАРАХ</button></li>}
        </ul>
    );
}

export default NavLinks;
