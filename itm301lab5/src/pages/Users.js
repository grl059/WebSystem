import React, { useEffect, useState } from 'react';
import UsersList from '../components/Users/UsersList';

function Users() {
    const [users, setUsers] = useState([]);
    useEffect(() => {
        fetch('http://localhost:5000/api/users')
            .then(res => res.json())
            .then(data => setUsers(data.users || []))
            .catch(err => console.error(err)); 
    }, []);
    return <UsersList items={users} />;
}

export default Users;
