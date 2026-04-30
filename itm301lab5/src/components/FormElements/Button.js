import React from 'react';
import { Link } from 'react-router-dom';
import './Button.css';

function Button(props) {
    var className = 'button';
    if (props.inverse) className = className + ' button--inverse';
    if (props.danger) className = className + ' button--danger';

    if (props.href) return <a className={className} href={props.href}>{props.children}</a>;

    if (props.to) return <Link to={props.to} className={className}>{props.children}</Link>;

    return (
        <button className={className} type={props.type}
            onClick={props.onClick} disabled={props.disabled}>
            {props.children}
        </button>
    );
}

export default Button;
