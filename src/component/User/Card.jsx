import React from 'react';
import { Link } from 'react-router';



const Card = ({one}) => {
    const {id,name,email,phone}=one;
    return (
        <div className='p-5 m-5 border-3 bg-amber-200 text-black'>
            <h3>name:{name}</h3>
            <p>email:{email}</p>
            <h4>phone:{phone}</h4>
            <Link to={`${id}`}>DATA</Link>
            
        </div>
    );
};

export default Card;