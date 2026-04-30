import React, { useState, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import Input from '../components/FormElements/Input';
import Button from '../components/FormElements/Button';
import Card from '../components/UIElements/Card';
import { AuthContext } from '../context/AuthContext';
import './PlaceForm.css';

function NewPlace() {
    var auth = useContext(AuthContext);
    var navigate = useNavigate();

    var [title, setTitle] = useState('');      
    var [description, setDescription] = useState(''); 
    var [address, setAddress] = useState('');    
    var [imageUrl, setImageUrl] = useState('');  
    
    async function handleSubmit(event) {
        event.preventDefault(); 

        const d = new Date();
        const createdAt = d.getFullYear() + ' оны ' + (d.getMonth()+1) + '-р сарын ' + d.getDate();

        try {
            const response = await fetch('http://localhost:5000/api/places', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    title,
                    description,
                    address,
                    location: { lat: 47.9184, lng: 106.9177 },
                    image: imageUrl || 'https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
                    creator: auth.userId,
                    createdAt
                })
            });

            if (response.ok) {
                navigate('/');
            } else {
                alert('Газар нэмэхэд алдаа гарлаа.');
            }
        } catch (err) {
            alert('Газар нэмэхэд алдаа гарлаа.');
        }
    }

    return (
        <Card className="place-form">
            <h2>Шинэ газар нэмэх</h2>
            <form onSubmit={handleSubmit}>
                <Input id="title" element="input" type="text" label="Гарчиг"
                    value={title} onChange={function (e) { setTitle(e.target.value); }} required />
                <Input id="description" element="textarea" label="Тайлбар"
                    value={description} onChange={function (e) { setDescription(e.target.value); }} required />
                <Input id="address" element="input" label="Хаяг"
                    value={address} onChange={function (e) { setAddress(e.target.value); }} required />
                <Input id="imageUrl" element="input" label="Зургийн URL"
                    value={imageUrl} onChange={function (e) { setImageUrl(e.target.value); }}
                    placeholder="Зургийн холбоос (заавал биш)" />
                <Button type="submit">ГАЗАР НЭМЭХ</Button>
            </form>
        </Card>
    );
}

export default NewPlace;
