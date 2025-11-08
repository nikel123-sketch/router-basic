import React from 'react';
import {  NavLink } from 'react-router';


const Home = () => {
    return (
        <div>
            <h1>this is home</h1>
         <nav className='font-bold text-3xl active:text-black'>
           <NavLink className=''  to='blog'>Blog</NavLink>
           <NavLink className='ml-5' to='about'>About</NavLink>
           <NavLink className='ml-5' to='privacy'>Privacy</NavLink>
           <NavLink className='ml-5' to='user'>User</NavLink>
           <NavLink className='ml-5' to='user2'>User2</NavLink>
           
         </nav>
        
        </div>
    );
};

export default Home;