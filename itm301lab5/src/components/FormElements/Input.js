import React from 'react';
import './Input.css';

function Input(props) {
    var element;

    if (props.element === 'input') {
        element = <input id={props.id} type={props.type} placeholder={props.placeholder}
            onChange={props.onChange} value={props.value} required={props.required} />;
    } else {
        element = <textarea id={props.id} rows={props.rows || 3}
            onChange={props.onChange} value={props.value} required={props.required} />;
    }

    return (
        <div className="form-control">
            <label htmlFor={props.id}>{props.label}</label>
            {element}
        </div>
    );
}

export default Input;
