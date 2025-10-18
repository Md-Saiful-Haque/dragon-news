import React from 'react';
import { FaFacebook, FaTwitter } from 'react-icons/fa';
import { FaSquareInstagram } from 'react-icons/fa6';

const FindUs = () => {
    return (
        <div className='mt-8'>
            <h1 className='font-semibold text-primary'>Find Us On</h1>
            <div className="join join-vertical w-full mt-5">
                <button className="btn bg-base-100 justify-start join-item"><FaFacebook /> Facebook</button>
                <button className="btn bg-base-100 justify-start join-item"><FaTwitter /> Twitter</button>
                <button className="btn bg-base-100 justify-start join-item"><FaSquareInstagram /> Instagram</button>
            </div>
        </div>
    );
};

export default FindUs;