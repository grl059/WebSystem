import React from 'react';
import './Card.css';

function Card(props) {
    var className = 'card';
    if (props.className) className = className + ' ' + props.className;
    return <div className={className} style={props.style}>{props.children}</div>;
}

export default Card;
