import React from 'react';
import { FaGithub, FaGoogle } from 'react-icons/fa';

const SocialLogin = () => {
    return (
        <div>
            <h1 className='font-bold'>Login With</h1>
            <div className='space-y-2.5 mt-3'>
                <button className='btn w-full border border-black text-blue-400'><FaGoogle size={20} /> Login with Google</button>
                <button className='btn w-full border border-black'><FaGithub size={20}/> Login with Github</button>
            </div>
        </div>
    );
};

export default SocialLogin;