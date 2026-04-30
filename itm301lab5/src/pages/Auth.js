import React, { useState, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import Card from '../components/UIElements/Card';
import Input from '../components/FormElements/Input';
import Button from '../components/FormElements/Button';
import { AuthContext } from '../context/AuthContext';
import './Auth.css';

function Auth() {
    var auth = useContext(AuthContext);
    var navigate = useNavigate();

    var [isLoginMode, setIsLoginMode] = useState(true);
    var [email, setEmail] = useState('');       
    var [password, setPassword] = useState('');
    var [name, setName] = useState('');         
    var [image, setImage] = useState('');       

    function switchMode() {
        setIsLoginMode(!isLoginMode); 
    }

    async function handleSubmit(event) {
        event.preventDefault();

        if (isLoginMode) {
            try {
                const response = await fetch('http://localhost:5000/api/users/login', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ email, password })
                });
                const responseData = await response.json();
                if (!response.ok) {
                    alert(responseData.message);
                } else {
                    auth.login(responseData.user.id);
                    navigate('/');
                }
            } catch (err) {
                alert('Нэвтрэхэд алдаа гарлаа.');
            }
        } else {
            try {
                const response = await fetch('http://localhost:5000/api/users/signup', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({
                        name,
                        email, 
                        password, 
                        image: image || 'https://images.unsplash.com/photo-1511367461989-f85a21fda167?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
                    })
                });
                const responseData = await response.json();
                if (!response.ok) {
                    alert(responseData.message);
                } else {
                    auth.login(responseData.user.id);
                    navigate('/');
                }
            } catch (err) {
                alert('Бүртгүүлэхэд алдаа гарлаа. (Мэдээлэл дутуу эсвэл мэйл давхардсан)');
            }
        }
    }

    return (
        <Card className="authentication">
            <h2>{isLoginMode ? 'Нэвтрэх' : 'Бүртгүүлэх'}</h2>
            <hr />
            <form onSubmit={handleSubmit}>
                {!isLoginMode && (
                    <Input element="input" id="name" type="text" label="Таны нэр"
                        value={name} onChange={function (e) { setName(e.target.value); }}
                        placeholder="Гэрэл" required />
                )}
                {!isLoginMode && (
                    <Input element="input" id="image" type="text" label="Зургийн URL"
                        value={image} onChange={function (e) { setImage(e.target.value); }}
                        placeholder="Зургийн холбоос" />
                )}
                <Input element="input" id="email" type="email" label="И-мэйл"
                    value={email} onChange={function (e) { setEmail(e.target.value); }}
                    placeholder="altangerelgerel059@gmail.com" required />
                <Input element="input" id="password" type="password" label="Нууц үг"
                    value={password} onChange={function (e) { setPassword(e.target.value); }}
                    placeholder="1234" required />
                <Button type="submit">{isLoginMode ? 'НЭВТРЭХ' : 'БҮРТГҮҮЛЭХ'}</Button>
            </form>
            <div className="auth-footer">
                <Button inverse onClick={switchMode}>
                    {isLoginMode ? 'БҮРТГҮҮЛЭХ' : 'НЭВТРЭХ'} РҮҮ ШИЛЖИХ
                </Button>
            </div>
        </Card>
    );
}

export default Auth;
