import React from 'react';
import swimmingImg from '../../assets/swimming.png'
import classImg from '../../assets/class.png'
import playGImg from '../../assets/playground.png'

const QZone = () => {
    return (
        <div className='bg-base-200 p-3 mt-5 '>
            <h1 className='font-semibold text-primary'>Q-Zone</h1>
            <div className='space-y-5'>
                <img src={swimmingImg} alt="" />
                <img src={classImg} alt="" />
                <img src={playGImg} alt="" />
            </div>
        </div>
    );
};

export default QZone;