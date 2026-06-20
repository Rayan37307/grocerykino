import React, { useContext } from 'react'
import { AppContext } from '../context/AppContext';
import { assets } from '../assets/assets';

const badgeColors = {
  "Best Seller": "bg-amber-500",
  "Trending": "bg-indigo-500",
  "New Arrival": "bg-green-500",
  "Limited Stock": "bg-red-500",
};

function ProductCard({item}) {
    const { navigate, addToCart, cartItems, removeFromCart } = useContext(AppContext);

  return (
    item && (
    <div onClick={()=> {
        navigate(`/productdetail/${item._id}`);
        scrollTo(0, 0);
        }} className='border border-gray-500/20 rounded-md md:px-4 px-3 py-2 bg-white min-w-24 max-w-56 w-full relative'>

        {item.badge && (
          <span className={`absolute top-2 left-2 z-10 text-[10px] md:text-xs font-semibold text-white px-2 py-0.5 rounded-full ${badgeColors[item.badge]}`}>
            {item.badge}
          </span>
        )}

        <div className='group cursor-pointer flex items-center justify-center px-2'>
            <img src={item.image[0]} alt="" className='group-hover:scale-105 transition max-w-26 md:max-w-36' />
        </div>
        <div className='text-gray-500/60 text-sm'>
        <p>{item.category}</p>
        <p className='text-gray-700 font-medium text-lg truncate w-full'>{item.name}</p>
            <div className='flex items-center gap-0.5'>
                {Array(5).fill("").map((_, i) => (
                <img key={i}
                src={i < Math.floor(item.rating || 4) ? assets.star_icon : assets.star_dull_icon}
                alt="rating"
                className="w-3 md:3.5"
                />
                ))}
                <p>({item.rating || 4})</p>
            </div>

            {item.stock <= 10 && (
              <p className='text-red-500 text-xs font-medium mt-1'>
                🔥 Only {item.stock} items left
              </p>
            )}

            <div className='flex items-end justify-between mt-3'>
               <p className='md:text-xl text-base font-medium text-indigo-500'>
                ${item.offerPrice}
                <span className='text-gray-500/60 md:text-sm text-xs line-through'>${item.price}</span>
               </p>

               <div className="text-indigo-500" onClick={(e)=> e.stopPropagation() }>
                        { !cartItems[item._id] ? (
                            <button onClick={()=> {addToCart(item._id);
                                scrollTo(0, 0);
                            }}  className="flex items-center justify-center gap-1 bg-indigo-100 border border-indigo-300 md:w-[80px] w-[64px] h-[34px] rounded text-indigo-600 font-medium">
                                <svg width="14" height="14" viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg">
                                    <path d="M.583.583h2.333l1.564 7.81a1.17 1.17 0 0 0 1.166.94h5.67a1.17 1.17 0 0 0 1.167-.94l.933-4.893H3.5m2.333 8.75a.583.583 0 1 1-1.167 0 .583.583 0 0 1 1.167 0m6.417 0a.583.583 0 1 1-1.167 0 .583.583 0 0 1 1.167 0" stroke="#615fff" strokeLinecap="round" strokeLinejoin="round" />
                                </svg>
                                Add
                            </button>
                        ) : (
                            <div className="flex items-center justify-center gap-2 md:w-20 w-16 h-[34px] bg-indigo-500/25 rounded select-none">
                                <button onClick={() =>  removeFromCart(item._id)} className="cursor-pointer text-md px-2 h-full" >
                                    -
                                </button>
                                <span className="w-5 text-center">{cartItems[item._id]}</span>
                                <button onClick={() => addToCart(item._id)} className="cursor-pointer text-md px-2 h-full" >
                                    +
                                </button>
                            </div>
                        )}
                    </div>
            </div>
        </div>
    </div>
    )
  )
}

export default ProductCard
