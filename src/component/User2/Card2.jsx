import React from 'react';

const Card2 = ({one2}) => {
    console.log(one2)
    const {name,email,phone}=one2;

    return (
        <div className=' p-5 m-4 border-2 text-black bg-amber-200'>
            
                <h3>{name}</h3>
                <h3>{email}</h3>
                <h3>{phone}</h3>
               
                
            
        </div>
    );
};

export default Card2;