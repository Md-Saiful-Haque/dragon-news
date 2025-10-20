import React from 'react';
import { Outlet } from 'react-router';
import Header from '../components/Header';
import LatestNews from '../components/LatestNews';
import Navbar from '../components/Navbar';
import LeftAside from '../components/HomeLayout/LeftAside';
import RightAside from '../components/HomeLayout/RightAside';

const MainLayout = () => {
    return (
        <div>
            <Header></Header>
            <section className='max-w-[1200px] mx-auto'>
                <LatestNews />
            </section>
            <nav className='max-w-[1200px] mx-auto'>
                <Navbar />
            </nav>
            <main className='max-w-[1200px] mx-auto grid grid-cols-12 mt-16 gap-6'>
                <aside className='col-span-3 sticky top-0 h-fit'>
                    <LeftAside />
                </aside>
                <section className="main_nav col-span-6">
                    <Outlet />
                </section>
                <aside className='col-span-3 sticky top-0 h-fit'>
                    <RightAside />
                </aside>
            </main>
        </div>
    );
};

export default MainLayout;