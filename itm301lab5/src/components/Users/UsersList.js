import React from 'react';
import UserItem from './UserItem';
import Card from '../UIElements/Card';
import './UsersList.css';

function UsersList(props) {
    if (props.items.length === 0) {
        return (
            <div className="center">
                <Card><h2>Одоогоор хэрэглэгч байхгүй байна. Нэвтрэх эсвэл бүртгүүлнэ үү!</h2></Card>
            </div>
        );
    }

    return (
        <ul className="users-list">
            {props.items.map(function (user) {
                return <UserItem key={user.id} id={user.id} image={user.image} name={user.name} placeCount={user.places?.length || 0} />;
            })}
        </ul>
    );
}

export default UsersList;
