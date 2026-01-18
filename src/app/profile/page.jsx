'use client'

import React from 'react'
import axios from 'axios'
import { useState, useEffect } from 'react'

const page = () => {
    const [user, setUser] = useState({});
    useEffect(() => {
        axios.get('http://localhost:3000/api/users/68f8da331ecae9f13aec147e')
            .then(response => {
                // console.log(response.data);
                setUser(response.data);
            });
    }, []);

    return (
        <div>
            <h1>Profile Page</h1>
           
                <div key={user._id}>
                    <h2>{user.name}</h2>
                    <p>{user.password}</p>
                    <p>{user.email}</p>
                    <p>{user.about}</p>
                </div>
        </div>
    )
}

export default page
