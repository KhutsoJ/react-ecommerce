import React, { useContext, useEffect, useState } from 'react'
import { ShopContext } from '../context/ShopContext'
import { assets } from '../assets/assets';
import { useLocation } from 'react-router-dom';

const SearchBar = () => {

    const { search, setSearch, isSearchVisible, setIsSearchVisible } = useContext(ShopContext);

    const location = useLocation();
    const isCollectionRoute = location.pathname.includes("collection");


    return isCollectionRoute && isSearchVisible ? (
        <search className='border-t border-b bg-gray-50 text-center'>
            <div className="inline-flex items-center justify-center border border-gray-400 px-5 py-2 my-5 mx-5 rounded-full w-3/4 sm:w-1/2">
                <input type="text" placeholder='Search' value={search} onChange={(e) => setSearch(e.target.value)} className='flex-1 outline-none bg-inherit text-sm' />
                <img src={assets.search_icon} alt="Search" className='w-4 cursor-pointer' />
            </div>
            <img onClick={() => setIsSearchVisible(false)} src={assets.cross_icon} alt="Hide search bar" className='inline w-3 cursor-pointer' />
        </search>
    ) : null
}

export default SearchBar
