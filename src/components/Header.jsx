import React from 'react';
import logo from '../assets/logo.png'
import { format } from 'date-fns';

const Header = () => {
    return (
        <div className='flex justify-center flex-col items-center mt-12'>
            <img src={logo} alt="" />
            <p className='text-accent mt-4'>Journalism Without Fear or Favour</p>
            <p className='text-accent font-medium mt-2.5'>{format(new Date ,'EEEE, MMMM d, y')}</p>
        </div>
    );
};

export default Header;