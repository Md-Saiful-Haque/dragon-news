import React, { useEffect, useState } from 'react';
import Header from '../components/Header';
import RightAside from '../components/HomeLayout/RightAside';
import NewsDetailsCard from '../components/NewsDetailsCard';
import { useLoaderData, useParams } from 'react-router';

const NewsDetails = () => {
    const data = useLoaderData();
    const { id } = useParams()
    const [news, setNews] = useState({})
    //console.log(data , id)

    useEffect(() => {
        const newsDetails = data.find(singleNews => singleNews.id == id)
        setNews(newsDetails)
    }, [data, id])


    return (
        <div>
            <header>
                <Header />
            </header>
            <main className='max-w-[1200px] mx-auto grid grid-cols-12 mt-10 gap-2.5'>
                <section className='col-span-9'>
                    <h2>Dragon News</h2>
                    <NewsDetailsCard news={news} />
                </section>
                <aside className='col-span-3'>
                    <RightAside></RightAside>
                </aside>
            </main>
        </div>
    );
};

export default NewsDetails;