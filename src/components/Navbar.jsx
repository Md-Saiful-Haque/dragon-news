import React from 'react';
import { NavLink } from 'react-router';
import user from "../assets/user.png"
const Navbar = () => {
    return (
        <div className='flex justify-between items-center mt-5'>
            <div></div>
            <div className='nav space-x-4 text-accent'>
                <NavLink to='/'>Home</NavLink>
                <NavLink to='/about'>About</NavLink>
                <NavLink to='/career'>Career</NavLink>
            </div>
            <div className='login flex items-center gap-2'>
                <img src={user} alt="" />
                <button className='btn btn-primary py-3 px-10 text-white'>Login</button>
            </div>
        </div>
    );
};

export default Navbar;