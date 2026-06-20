import React, { useContext, useEffect, useState } from 'react'
import { AppContext } from '../context/AppContext';
import { Link, useParams } from 'react-router-dom';
import { assets } from '../assets/assets';

function ProductDetail() {
    const { products, navigate, addToCart }  = useContext(AppContext);
    const [thumbnail, setThumbnail] = useState(null);
    const [openFaq, setOpenFaq] = useState(null);
    const [isSticky, setIsSticky] = useState(false);

    const {id} = useParams();
    const filteredProduct = products.find(item=> item._id === id);

    useEffect(()=>{
        setThumbnail(filteredProduct?.image[0] ? filteredProduct.image[0] : null );
    },[filteredProduct]);

    useEffect(() => {
        const handleScroll = () => {
            setIsSticky(window.scrollY > 400);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
    filteredProduct && (
        <div className="max-w-6xl w-full px-6 mt-16 pb-24">
            <p>
                <Link to={"/"}>Home</Link> /
                <Link to={"/products"}> All Products</Link> /
                <Link to={`/categorydetail/${filteredProduct.category.toLowerCase()}`}> {filteredProduct.category}</Link> /
                <span className="text-indigo-500"> {filteredProduct.name}</span>
            </p>

            <div className="flex flex-col md:flex-row gap-16 mt-4">
                <div className="flex gap-3">
                    <div className="flex flex-col gap-3">
                        {filteredProduct.image.map((image, index) => (
                            <div key={index} onClick={() => setThumbnail(image)} className="border max-w-24 border-gray-500/30 rounded overflow-hidden cursor-pointer" >
                                <img src={image} alt={`Thumbnail ${index + 1}`} />
                            </div>
                        ))}
                    </div>
                    <div className="border border-gray-500/30 max-w-100 rounded overflow-hidden">
                        <img src={thumbnail} alt="Selected product" className="w-full h-full object-cover" />
                    </div>
                </div>

                <div className="text-sm w-full md:w-1/2">
                    {filteredProduct.badge && (
                        <span className={`inline-block text-xs font-semibold text-white px-3 py-1 rounded-full mb-3 ${
                            filteredProduct.badge === "Best Seller" ? "bg-amber-500" :
                            filteredProduct.badge === "Trending" ? "bg-indigo-500" :
                            filteredProduct.badge === "New Arrival" ? "bg-green-500" :
                            "bg-red-500"
                        }`}>
                            {filteredProduct.badge}
                        </span>
                    )}
                    <h1 className="text-3xl font-medium">{filteredProduct.name}</h1>

                    <div className="flex items-center gap-0.5 mt-1">
                        {Array(5).fill('').map((_, i) => (
                            <img key={i}
                              src={i < Math.floor(filteredProduct.rating || 4) ? assets.star_icon : assets.star_dull_icon}
                              alt="rating"
                              className="w-3.5 md:w-4"
                            />
                        ))}
                        <p className="text-base ml-2">({filteredProduct.rating || 4})</p>
                    </div>

                    {filteredProduct.stock <= 10 && (
                        <p className="text-red-500 text-sm font-medium mt-2">
                            🔥 Only {filteredProduct.stock} items left — order soon!
                        </p>
                    )}

                    <div className="mt-6">
                        <p className="text-gray-500/70 line-through">MRP: ${filteredProduct.price}</p>
                        <p className="text-2xl font-medium">MRP: ${filteredProduct.offerPrice}</p>
                        <span className="text-gray-500/70">(inclusive of all taxes)</span>
                    </div>

                    <p className="text-base font-medium mt-6">About Product</p>
                    <ul className="list-disc ml-4 text-gray-500/70">
                        {filteredProduct.description.map((desc, index) => (
                            <li key={index}>{desc}</li>
                        ))}
                    </ul>

                    <div className="flex items-center mt-10 gap-4 text-base">
                        <button onClick={()=> addToCart(filteredProduct._id)} className="w-full py-3.5 cursor-pointer font-medium bg-gray-100 text-gray-800/80 hover:bg-gray-200 transition" >
                            Add to Cart
                        </button>
                        <button onClick={()=> {
                          addToCart(filteredProduct._id);
                          navigate("/cart");
                        }}
                            className="w-full py-3.5 cursor-pointer font-medium bg-indigo-500 text-white hover:bg-indigo-600 transition" >
                            Buy now
                        </button>
                    </div>
                </div>
            </div>

            {/* FAQ Accordion */}
            {filteredProduct.faqs && filteredProduct.faqs.length > 0 && (
                <div className="mt-16 max-w-3xl">
                    <h2 className="text-2xl font-medium mb-6">Frequently Asked Questions</h2>
                    <div className="space-y-3">
                        {filteredProduct.faqs.map((faq, index) => (
                            <div key={index} className="border border-gray-200 rounded-lg overflow-hidden">
                                <button
                                    onClick={() => setOpenFaq(openFaq === index ? null : index)}
                                    className="w-full flex items-center justify-between px-5 py-4 text-left font-medium text-gray-800 hover:bg-gray-50 transition cursor-pointer"
                                >
                                    <span>{faq.question}</span>
                                    <svg
                                        className={`w-5 h-5 text-gray-500 transition-transform ${openFaq === index ? 'rotate-180' : ''}`}
                                        fill="none" viewBox="0 0 24 24" stroke="currentColor"
                                    >
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                                    </svg>
                                </button>
                                <div className={`overflow-hidden transition-all duration-300 ${openFaq === index ? 'max-h-40' : 'max-h-0'}`}>
                                    <p className="px-5 pb-4 text-gray-500">{faq.answer}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            )}

            {/* Sticky Add to Cart / Buy Now */}
            {isSticky && (
                <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 shadow-lg z-50 px-6 py-3">
                    <div className="max-w-6xl mx-auto flex items-center justify-between gap-4">
                        <div className="flex items-center gap-3">
                            <img src={filteredProduct.image[0]} alt="" className="w-12 h-12 object-cover rounded" />
                            <div>
                                <p className="font-medium text-sm">{filteredProduct.name}</p>
                                <p className="text-indigo-500 font-medium">${filteredProduct.offerPrice}</p>
                            </div>
                        </div>
                        <div className="flex items-center gap-3">
                            <button onClick={()=> addToCart(filteredProduct._id)} className="px-6 py-2.5 cursor-pointer font-medium bg-gray-100 text-gray-800/80 hover:bg-gray-200 transition rounded text-sm">
                                Add to Cart
                            </button>
                            <button onClick={()=> {
                              addToCart(filteredProduct._id);
                              navigate("/cart");
                            }}
                                className="px-6 py-2.5 cursor-pointer font-medium bg-indigo-500 text-white hover:bg-indigo-600 transition rounded text-sm">
                                Buy now
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    )
    );
};

export default ProductDetail
