import React, { use } from 'react';
import { NavLink } from 'react-router';

const categoryPromies = fetch('/categories.json').then(res => res.json())

const Categories = () => {
    const categories = use(categoryPromies)
    //console.log(category)
    return (
        <div className=''>
            <h1 className='font-bold'>All Categories</h1>
            <div className='grid grid-cols-1 mt-5 gap-2'>
            {
                categories.map(category => <NavLink key={category.id} className='btn bg-base-100 border-0 hover:bg-base-300 text-accent' to={`/category/${category.id}`}>{category.name}</NavLink>)
            }
            </div>
        </div>
    );
};

export default Categories;