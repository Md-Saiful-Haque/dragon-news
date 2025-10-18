import React, { useEffect, useState } from 'react';
import { useLoaderData, useParams } from 'react-router';
import NewsCard from '../components/NewsCard';

const Category = () => {
    const { id } = useParams();
    const data = useLoaderData()
    const [categoryNews, setCategoryNews] = useState([])
    // console.log(id , data)

    useEffect(() => {
        if (id == '0') {
            setCategoryNews(data)
            return
        }
        else if (id == '1') {
            const filteredData = data.filter(news => news.others.is_today_pick === true)
            setCategoryNews(filteredData)
        }
        else {
            const filteredData = data.filter(news => news.category_id == id)
            setCategoryNews(filteredData)
        }
    }, [data, id])


    return (
        <div>
            <h2 className='font-bold'>Dragon News Home</h2>
            <div className='grid grid-cols-1 mt-5'>
                {
                    categoryNews.map(news => <NewsCard key={news.id} news={news} />)
                }
            </div>
        </div>
    );
};

export default Category;