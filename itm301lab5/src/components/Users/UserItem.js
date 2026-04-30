
import React from 'react';
import { Link } from 'react-router-dom';
import Card from '../UIElements/Card';
import './UserItem.css';

function UserItem(props) {
    return (
        <li className="user-item">
            <Card className="user-item__content">
                <Link to={'/' + props.id + '/places'}>
                    <div className="user-item__image">
                        <img src={props.image} alt={props.name} />
                    </div>
                    <div className="user-item__info">
                        <h2>{props.name}</h2>
                        <h3>{props.placeCount} газар</h3>
                    </div>
                </Link>
            </Card>
        </li>
    );
}

export default UserItem;
