import React, { useContext } from 'react';
import Card from '../UIElements/Card';
import Button from '../FormElements/Button';
import { AuthContext } from '../../context/AuthContext';
import './PlaceItem.css';

function PlaceItem(props) {
    var auth = useContext(AuthContext);
    var isOwner = (auth.userId === props.creatorId);

    async function handleDelete() {
        if (window.confirm('Та энэ газрыг устгахдаа итгэлтэй байна уу?')) {
            try {
                const response = await fetch(`http://localhost:5000/api/places/${props.id}`, {
                    method: 'DELETE'
                });
                if (response.ok) {
                    if (props.onDelete) props.onDelete();
                } else {
                    alert('Газар устгахад алдаа гарлаа.');
                }
            } catch (err) {
                alert('Газар устгахад алдаа гарлаа.');
            }
        }
    }

    return (
        <li className="place-item">
            <Card className="place-item__content">
                <div className="place-item__image">
                    <img src={props.image} alt={props.title} />
                </div>

                <div className="place-item__info">
                    <h2>{props.title}</h2>         
                    <h3>{props.address}</h3>         
                    <p>{props.description}</p>
                    {props.createdAt && <p style={{color: '#64748b', fontSize: '1rem'}}> Бүртгэсэн: {props.createdAt}</p>}
                </div>

                <div className="place-item__actions">
                    {isOwner && <Button to={'/places/' + props.id}>ЗАСАХ</Button>}
                    {isOwner && <Button danger onClick={handleDelete}>УСТГАХ</Button>}
                </div>
            </Card>
        </li>
    );
}

export default PlaceItem;
