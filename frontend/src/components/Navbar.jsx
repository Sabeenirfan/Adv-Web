import React, { useContext, useState } from 'react'
import { assets } from '../assets/assets'
import { NavLink, Link } from 'react-router-dom'
import { ShopContext } from '../context/ShopContext'

const Navbar = () => {
    const [visible, setVisible] = useState(false)
    const { setShowSearch, getCartCount, navigate, token, setToken, setCartItems } = useContext(ShopContext)

    const logout = () => {
        navigate('/login')
        localStorage.removeItem('token')
        setToken('')
        setCartItems({})
    }

    return (
        <div className='flex items-center justify-between py-5 px-4 md:px-10 bg-white/80 backdrop-blur-md text-gray-800 shadow-md border-b border-pink-100 fixed top-0 left-0 right-0 z-50'>

            <Link to='/' className='flex items-center'>
                <div className='text-2xl font-bold'>
                    <span className='bg-gradient-to-r from-pink-400 to-pink-600 bg-clip-text text-transparent'>Lumina</span>
                    <span className='text-gray-800'> Skin</span>
                </div>
            </Link>

            <ul className='hidden sm:flex gap-8 text-sm font-semibold tracking-wide'>
                {['/', '/collection', '/about', '/contact'].map((path, i) => {
                    const labels = ['HOME', 'COLLECTION', 'ABOUT', 'CONTACT']
                    return (
                        <NavLink
                            key={path}
                            to={path}
                            className={({ isActive }) =>
                                `relative transition-all duration-300 hover:text-pink-500 ${
                                    isActive ? 'text-pink-500' : ''
                                }`
                            }
                        >
                            {labels[i]}
                            <span className="absolute bottom-[-6px] left-0 w-0 h-[2px] bg-pink-400 transition-all duration-300 group-hover:w-full"></span>
                        </NavLink>
                    )
                })}
            </ul>

            <div className='flex items-center gap-6'>
                <img
                    onClick={() => setShowSearch(true)}
                    src={assets.search_icon}
                    className='w-5 cursor-pointer hover:scale-110 transition-transform duration-200 opacity-70 hover:opacity-100'
                    alt="Search"
                />

                <div className='relative group'>
                    <img
                        onClick={() => !token && navigate('/login')}
                        src={assets.profile_icon}
                        className='w-5 cursor-pointer hover:scale-110 transition-transform duration-200 opacity-70 hover:opacity-100'
                        alt="Profile"
                    />
                    {token && (
                        <div className='hidden group-hover:flex absolute right-0 top-2 mt-4 bg-white backdrop-blur-md text-sm text-gray-700 p-4 rounded-lg flex-col gap-2 w-40 shadow-lg border border-pink-100 transition-all duration-300'>
                            <p className='hover:text-pink-500 cursor-pointer'>My Profile</p>
                            <p onClick={() => navigate('/orders')} className='hover:text-pink-500 cursor-pointer'>Orders</p>
                            <p onClick={logout} className='hover:text-red-500 cursor-pointer'>Logout</p>
                        </div>
                    )}
                </div>

                <Link to='/cart' className='relative'>
                    <img
                        src={assets.cart_icon}
                        className='w-5 cursor-pointer hover:scale-110 transition-transform duration-200 opacity-70 hover:opacity-100'
                        alt="Cart"
                    />
                    <p className='absolute -right-2 -bottom-2 w-4 h-4 bg-pink-500 text-white text-[10px] flex items-center justify-center rounded-full'>
                        {getCartCount()}
                    </p>
                </Link>

                <img
                    onClick={() => setVisible(true)}
                    src={assets.menu_icon}
                    className='w-5 cursor-pointer sm:hidden opacity-70'
                    alt="Menu"
                />
            </div>

            {/* Sidebar menu for small screen */}
            <div
                className={`fixed top-0 right-0 h-full w-full bg-gradient-to-b from-pink-50 to-purple-50 text-gray-800 z-40 transform ${
                    visible ? 'translate-x-0' : 'translate-x-full'
                } transition-transform duration-300 ease-in-out sm:hidden`}
            >
                <div className='p-5 flex flex-col gap-4'>
                    <div
                        onClick={() => setVisible(false)}
                        className='flex items-center gap-3 text-sm cursor-pointer text-gray-600 hover:text-pink-500 transition'
                    >
                        <img src={assets.dropdown_icon} className='h-4 rotate-180' alt="Back" />
                        <span>Back</span>
                    </div>

                    {['/', '/collection', '/about', '/contact'].map((path, i) => {
                        const labels = ['HOME', 'COLLECTION', 'ABOUT', 'CONTACT']
                        return (
                            <NavLink
                                key={path}
                                to={path}
                                onClick={() => setVisible(false)}
                                className='border-b border-pink-100 pb-2 pt-3 text-lg font-medium hover:text-pink-500 transition-all'
                            >
                                {labels[i]}
                            </NavLink>
                        )
                    })}
                </div>
            </div>
        </div>
    )
}

export default Navbar
