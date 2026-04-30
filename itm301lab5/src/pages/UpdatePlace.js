import React, { useState, useEffect, useContext } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import Input from '../components/FormElements/Input';
import Button from '../components/FormElements/Button';
import Card from '../components/UIElements/Card';
import { AuthContext } from '../context/AuthContext';
import './PlaceForm.css';

function UpdatePlace() {
    var pid = useParams().pid;
    var navigate = useNavigate();
    var auth = useContext(AuthContext);

    var [isLoading, setIsLoading] = useState(true);     
    var [loadedPlace, setLoadedPlace] = useState(null);  
    var [title, setTitle] = useState('');                 
    var [description, setDescription] = useState('');   

    useEffect(function () {
        async function fetchPlace() {
            try {
                const response = await fetch(`http://localhost:5000/api/places/${pid}`);
                const responseData = await response.json();
                if (response.ok && responseData.place) {
                    setLoadedPlace(responseData.place);
                    setTitle(responseData.place.title);
                    setDescription(responseData.place.description);
                }
            } catch (err) {
                console.error(err);
            }
            setIsLoading(false);
        }
        fetchPlace();
    }, [pid]);

    if (isLoading) return <div className="center"><h2>Ачаалж байна...</h2></div>;
    if (!loadedPlace) return <div className="center"><Card><h2>Газар олдсонгүй!</h2></Card></div>;

    if (loadedPlace.creator !== auth.userId) return <div className="center"><Card><h2>Танд засварлах эрх алга!</h2></Card></div>;
    
    async function handleSubmit(event) {
        event.preventDefault();
        try {
            const response = await fetch(`http://localhost:5000/api/places/${pid}`, {
                method: 'PATCH',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ title, description })
            });

            if (response.ok) {
                navigate(`/${auth.userId}/places`);
            } else {
                alert('Газар шинэчлэхэд алдаа гарлаа.');
            }
        } catch (err) {
            alert('Газар шинэчлэхэд алдаа гарлаа.');
        }
    }

    return (
        <Card className="place-form">
            <h2>Газар засварлах</h2>
            <form onSubmit={handleSubmit}>
                <Input id="title" element="input" type="text" label="Гарчиг"
                    value={title} onChange={function (e) { setTitle(e.target.value); }} required />
                <Input id="description" element="textarea" label="Тайлбар"
                    value={description} onChange={function (e) { setDescription(e.target.value); }} required />
                <Button type="submit">ГАЗАР ШИНЭЧЛЭХ</Button>
            </form>
        </Card>
    );
}

export default UpdatePlace;
