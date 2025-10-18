import React from 'react';
import Marquee from 'react-fast-marquee';

const LatestNews = () => {
    return (
        <div className='flex items-center bg-base-200 gap-5 p-2.5 mt-7'>
            <p className='text-base-100 bg-secondary py-2 px-6'>Latest</p>
            <Marquee className='flex gap-4' pauseOnHover={true}>
                <p className='font-semibold'>Lorem ipsum dolor sit, amet consectetur adipisicing elit. Laboriosam natus maxime vero eveniet laudantium eos dolores dolore rem velit odio?</p>
            </Marquee>
        </div>
    );
};

export default LatestNews;