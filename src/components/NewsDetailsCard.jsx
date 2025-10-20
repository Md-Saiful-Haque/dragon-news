import React from 'react';
import { Link } from 'react-router';

const NewsDetailsCard = ({ news }) => {
    console.log(news)
    return (
        <div className='p-3'>
            <div className='bg-[#FFFFFF] shadow-lg p-4 space-y-5'>
                <img className='w-full h-[410px]' src={news.image_url} alt="" />
                <h2 className='font-bold text-2xl'>{news.title}</h2>
                <p>{news.details}</p>
                <Link to={`/category/${news.category_id}`}><button className='btn bg-secondary text-white'>All news in this category</button></Link>
            </div>
        </div>
    );
};

export default NewsDetailsCard;