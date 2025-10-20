import React from 'react';
import Navbar from '../components/Navbar';
import { Outlet } from 'react-router';

const AuthLayout = () => {
    return (
        <div className='bg-base-200 min-h-screen'>
            <header className='max-w-[1200px] mx-auto py-3'>
                <Navbar></Navbar>
            </header>
            <main className='max-w-[1200px] mx-auto'>
                <Outlet />
            </main>
        </div>
    );
};

export default AuthLayout;