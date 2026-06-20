import { createContext, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { dummyProducts } from "../assets/assets";
import toast from "react-hot-toast"


export const AppContext = createContext(null);



const AppContextProvider = ({children})=>{

        const navigate = useNavigate();
        const [user, setUser] = useState(null);
        const [isSeller, setIsSeller] = useState(null);
        const [showUserLogin, setShowUserLogin] = useState(false);
        const [products, setProducts] = useState([])
        const [cartItems, setCartItems] = useState({})
        const [searchQuery, setSearchQuery] = useState("")
        const [orders, setOrders] = useState([])


        const fetchProductsData = async ()=>{
                setProducts(dummyProducts)
        }

        useEffect(()=>{
                fetchProductsData();
        },[])


        const addToCart = (itemId)=>{
                let cartData = structuredClone(cartItems)
                if (cartData[itemId]){
                     cartData[itemId] += 1
                }else{
                     cartData[itemId] = 1
                }
                setCartItems(cartData);
                toast.success("Added to Cart")
        }

        const updateCartItem = (itemId, quantity)=>{
                let cartData = structuredClone(cartItems);
                cartData[itemId] = quantity;
                setCartItems(cartData);
                toast.success("Item Updated Successfully")
        }

        const cartCount = ()=>{
                let totalCount = 0;
                for (const item in cartItems){
                        totalCount += cartItems[item]
                }
                return totalCount;
        }

        const totalCartAmount = ()=>{
                let totalAmount = 0
                for(const items in cartItems){
                        let itemInfo = products.find(item=> item._id === items);
                        if(cartItems[items] > 0){
                                totalAmount += cartItems[items] * itemInfo.offerPrice;
                        }
                }
                return Math.floor(totalAmount*100) / 100;
        };

        const removeFromCart = (itemId)=>{
                let cartData = structuredClone(cartItems)
                if(cartData[itemId]){
                        cartData[itemId] -= 1
                        if (cartData[itemId] === 0 ){
                                delete cartData[itemId]
                        }
                        toast('Item Removed from Cart', {
                                icon: '🗑️',
                                });
                        setCartItems(cartData)
                }
        }

        const clearCart = () => {
                setCartItems({});
        }

        const placeOrder = (address, paymentType) => {
                if (cartCount() === 0) {
                        toast.error("Cart is empty");
                        return null;
                }
                if (!address) {
                        toast.error("Please select a delivery address");
                        return null;
                }

                const orderItems = [];
                for (const itemId in cartItems) {
                        const product = products.find(p => p._id === itemId);
                        if (product) {
                                orderItems.push({
                                        product,
                                        quantity: cartItems[itemId],
                                        _id: `${itemId}_${Date.now()}`,
                                });
                        }
                }

                const subtotal = totalCartAmount();
                const tax = Math.floor(subtotal * 2) / 100;

                const newOrder = {
                        _id: `ord_${Date.now()}`,
                        userId: user?._id || "guest",
                        items: orderItems,
                        amount: subtotal + tax,
                        address,
                        status: "Order Placed",
                        paymentType,
                        isPaid: paymentType === "Online",
                        createdAt: new Date().toISOString(),
                        updatedAt: new Date().toISOString(),
                };

                setOrders(prev => [newOrder, ...prev]);
                clearCart();
                toast.success("Order placed successfully!");
                return newOrder;
        }


        const value = {navigate, user, setUser, isSeller, setIsSeller, showUserLogin, setShowUserLogin, products, setProducts, cartItems, addToCart, updateCartItem, cartCount, totalCartAmount, removeFromCart, clearCart, searchQuery, setSearchQuery, orders, placeOrder };

        return (
                <AppContext.Provider value={value}>
                        {children}
                </AppContext.Provider>
        )
}

export default AppContextProvider;
