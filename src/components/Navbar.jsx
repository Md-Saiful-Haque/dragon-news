import React, { use } from 'react';
import { Link, NavLink } from 'react-router';
import userI from "../assets/user.png"
import { AuthContext } from '../provider/AuthContext';
const Navbar = () => {
    const { user, logOut } = use(AuthContext)

    const handleLogout = () => {
        logOut()
            .then(() => {
                alert("Logged Out")
            })
            .catch(error => {
                console.log(error.message)
            })
    }

    return (
        <div className='flex justify-between items-center mt-5'>
            <div></div>
            <div className='nav space-x-4 text-accent'>
                <NavLink to='/'>Home</NavLink>
                <NavLink to='/about'>About</NavLink>
                <NavLink to='/career'>Career</NavLink>
            </div>
            <div className='login flex items-center gap-2'>
                <img className='w-10 h-10' src={`${user ? user.photoURL : userI}`} alt="" />
                {user ? <Link><button onClick={handleLogout} className='btn btn-primary py-3 px-10 text-white'>Logout</button></Link> : <Link to='/auth/login'><button className='btn btn-primary py-3 px-10 text-white'>Login</button></Link>}
            </div>
        </div>
    );
};

export default Navbar;