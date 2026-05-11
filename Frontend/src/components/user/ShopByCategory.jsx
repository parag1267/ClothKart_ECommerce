import React, { useEffect } from 'react'
import { NavLink } from 'react-router-dom';
import { fetchCategories } from '../../features/categories/categoriesSlice';
import { useDispatch, useSelector } from 'react-redux';


const ShopByCategory = () => {
    const dispatch = useDispatch();

    const { categories, loading } = useSelector(
        (state) => state.category
    );

    useEffect(() => {
        dispatch(fetchCategories());
    }, [dispatch]);

    return (
        <section className='bg-gray-50 py-11 md:py-20'>
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-10 md:mb-14">
                    <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-extrabold tracking-tight text-gray-900">
                        Shop by Category
                    </h2>

                    <p className="text-gray-400 mt-1 md:mt-3 text-sm md:text-base max-w-sm mx-auto leading-relaxed">
                        Discover fashion tailored for you
                    </p>

                    <div className="mt-2 md:mt-4 flex items-center justify-center gap-2">
                        <div className="h-0.5 w-12 bg-gray-200 rounded-full" />
                        <div className="h-0.75 w-8 bg-blue-500 rounded-full" />
                        <div className="h-0.5 w-12 bg-gray-200 rounded-full" />
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
                    {categories.map((category) => (
                        <NavLink to={`/${category.name.toLowerCase()}`} key={category._id} className='group relative overflow-hidden rounded-xl md:rounded-2xl'>
                            <img src={category.images?.url} alt={category.name} className='h-75 sm:h-90 md:h-105 w-full object-cover transition duration-700 group-hover:scale-110' />

                            <div className="absolute inset-0 bg-black/40 group-hover:bg-black/50 transition"></div>

                            <div className="absolute bottom-4 sm:bottom-6 md:bottom-8 left-4 sm:left-6 md:left-8 right-4 sm:right-6 md:right-8 backdrop-blur-md bg-white/20 border border-white/30 rounded-lg md:rounded-xl p-4 sm:p-5 md:p-6 transform transition duration-500 group-hover:-translate-y-2">
                                <h3 className='text-white text-xl sm:text-2xl md:text-3xl font-bold mb-1 sm:mb-2'>
                                    {category.name}
                                </h3>

                                <p className="text-white/80 text-xs sm:text-sm mb-2 sm:mb-3">
                                    Explore the latest {category.name} collection
                                </p>

                                <span className="inline-block text-white border border-white px-3 sm:px-4 py-1.5 sm:py-2 rounded-full text-xs sm:text-sm group-hover:bg-white group-hover:text-black transition">
                                    Shop Now
                                </span>
                            </div>
                        </NavLink>
                    ))}
                </div>
            </div>
        </section>
    )
}

export default ShopByCategory
