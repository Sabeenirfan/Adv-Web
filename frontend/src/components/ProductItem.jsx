import React, { useContext } from 'react'
import { ShopContext } from '../context/ShopContext'
import { Link } from 'react-router-dom';

const ProductItem = ({ id, image, name, price }) => {
    const { currency } = useContext(ShopContext);

    return (
        <Link to={`/product/${id}`} className="group cursor-pointer">
            {/* Container with soft background */}
            <div className="bg-white/80 backdrop-blur-sm p-3 lg:p-4 rounded-2xl shadow-md hover:shadow-xl hover:shadow-pink-200/50 transition-all duration-300 hover:-translate-y-1 border border-pink-50">
                {/* Product Image */}
                <div className="w-full overflow-hidden rounded-xl bg-gradient-to-br from-pink-50 to-purple-50">
                    <img src={image[0]} className="h-52 w-full object-cover group-hover:scale-110 transition-all duration-500" alt={name} />
                </div>

                <p className="mt-4 text-sm font-semibold text-gray-800 group-hover:text-pink-500 transition-all duration-300 line-clamp-2 h-10">
                    {name}
                </p>

                {/* Product Price */}
                <p className="text-lg font-bold text-pink-500 mt-2">
                    {currency}{price}
                </p>
            </div>
        </Link>
    )
}

export default ProductItem
