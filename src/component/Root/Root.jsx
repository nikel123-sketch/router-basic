import React from 'react';
import Home from '../home/Home';
import { Outlet } from 'react-router';
import About from '../About/About';
import Sidebar from '../Sidebar/Sidebar';
import Futter from '../Futter/Futter';

const Root = () => {
    return (
        <div >
            <Home></Home>
            
            <div className='flex border-2 gap-16 mt-9'>
                <Sidebar></Sidebar>
                <Outlet ></Outlet>
            </div>
            <Futter></Futter>
        </div>
    );
};

export default Root;