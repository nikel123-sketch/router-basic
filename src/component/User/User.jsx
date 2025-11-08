
import React from 'react';
import { useLoaderData } from 'react-router';
import Card from './Card';

const User = () => {
    const user=useLoaderData();
    
    return (
        <div>
            <h1>this is user</h1>
            <div>
                {
                    user.map(one=><Card key={one.id} one={one}></Card>)
                }
            </div>
        </div>
    );
};

export default User;