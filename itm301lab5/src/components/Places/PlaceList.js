import React from 'react';
import Card from '../UIElements/Card';
import PlaceItem from './PlaceItem';
import Button from '../FormElements/Button';
import './PlaceList.css';

function PlaceList(props) {
    if (props.items.length === 0) {
        return (
            <div className="place-list center">
                <Card>
                    <h2>Шинэ газар нэмэх үү?</h2>
                    <Button to="/places/new">Газар хуваалцах</Button>
                </Card>
            </div>
        );
    }

    return (
        <ul className="place-list">
            {props.items.map(function (place) {
                return <PlaceItem key={place.id} id={place.id} image={place.image}
                    title={place.title} description={place.description}
                    address={place.address} creatorId={place.creator} createdAt={place.createdAt}
                    onDelete={props.onDeletePlace} />;
            })}
        </ul>
    );
}

export default PlaceList;
