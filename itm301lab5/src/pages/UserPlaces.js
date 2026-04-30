import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import PlaceList from '../components/Places/PlaceList';

function UserPlaces() {
    var userId = useParams().uid;
    const [places, setPlaces] = useState([]);

    function fetchPlaces() { 
        fetch(`http://localhost:5000/api/places/user/${userId}`)
            .then(res => res.json())
            .then(data => setPlaces(data.places || []))
            .catch(err => console.error(err)); 
    }

    useEffect(() => {
        fetchPlaces();
    }, [userId]);

    return <PlaceList items={places} onDeletePlace={fetchPlaces} />;
}

export default UserPlaces;
