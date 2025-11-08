import React, { use } from 'react';
import Card2 from './Card2';

const User2 = ({promise}) => {
    const usee=use(promise);
    
    return (
        <div>
            <h1>this is user2</h1>
            {
              usee.map(one2=><Card2 key={one2.id} one2={one2}></Card2>)
            }
        </div>
    );
};

export default User2;