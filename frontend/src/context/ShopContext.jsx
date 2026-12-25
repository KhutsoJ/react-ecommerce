import { createContext, useEffect, useState } from "react";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";
import axios from "axios";

export const ShopContext = createContext({
    backendUrl: '',
    token: '',
    setToken: () => { },
    products: [],
    currency: '',
    deliveryFee: 0,
    formatPrice: (price) => { },
    search: '',
    setSearch: () => { },
    isSearchVisible: false,
    setIsSearchVisible: () => { },
    cartItems: {},
    setCartItems: () => { },
    getUserCart: async () => { },
    addToCart: (itemId, size) => { },
    getCartCount: () => { },
    updateQuantity: (itemId, size, quantity) => { },
    getCartAmount: () => { },
    navigate: () => { },
});

const ShopContextProvider = ({ children }) => {
    const backendUrl = import.meta.env.VITE_BACKEND_URL;

    const [token, setToken] = useState('');
    const currency = 'R';
    const deliveryFee = 10;
    const formatPrice = (price) => (`${currency}${price}`);

    const [search, setSearch] = useState('');
    const [isSearchVisible, setIsSearchVisible] = useState(true);
    const [cartItems, setCartItems] = useState({});
    const navigate = useNavigate();
    const [products, setProducts] = useState([]);

    const addToCart = async (itemId, size) => {

        if (!size) {
            toast.error('Select Product Size');
            return;
        }

        toast.dismiss();
        toast.info('Added to cart');

        let cartData = structuredClone(cartItems);

        if (cartData[itemId]) {
            if (cartData[itemId][size]) {
                cartData[itemId][size] += 1;
            } else {
                cartData[itemId][size] = 1;
            }
        } else {
            cartData[itemId] = {};
            cartData[itemId][size] = 1;
        }
        setCartItems(cartData);

        if (token) {
            try {
                await axios.post(backendUrl + '/api/cart/add', { itemId, size }, { headers: { token } });
            } catch (error) {
                console.log(error);
                toast.error(error.message);
            }
        }
    }

    const getCartCount = () => {
        let totalCount = 0;
        for (const items in cartItems) {
            for (const item in cartItems[items]) {
                try {
                    if (cartItems[items][item] > 0) {
                        totalCount += cartItems[items][item];
                    }
                } catch (error) {
                    console.log(error);
                }
            }
        }
        return totalCount;
    }

    const updateQuantity = async (itemId, size, quantity) => {
        let cartData = structuredClone(cartItems);

        cartData[itemId][size] = quantity;
        setCartItems(cartData);

        if (token) {
            try {
                await axios.post(backendUrl + '/api/cart/update', { itemId, size, quantity }, { headers: { token } });
            } catch (error) {
                console.log(error);
                toast.error(error.message);
            }
        }
    }

    const getUserCart = async (token) => {
        try {
            const response = await axios.post(backendUrl + '/api/cart/get', {}, { headers: { token } });
            if (response.data.success) {
                setCartItems(response.data.cartData);
            }
        } catch (error) {
            console.log(error);
            toast.error(error.message);
        }
    }

    const getCartAmount = () => {
        let totalAmount = 0;
        for (const itemId in cartItems) {
            const itemInfo = products.find((product) => product._id === itemId);
            if (!itemInfo) continue;

            for (const size in cartItems[itemId]) {
                if (cartItems[itemId][size] > 0) {
                    totalAmount += itemInfo.price * cartItems[itemId][size];
                }
            }
        }
        return totalAmount;
    }

    const getProductsData = async () => {
        try {
            const response = await axios.get(backendUrl + "/api/products");
            if (response.data.success) {
                setProducts(response.data.products);
            } else {
                toast.error(response.data.msg);
            }
        } catch (error) {
            console.log(`ERROR RECEIVING PRODUCTS ${error}`);
            toast.error(error.message);
        }
    }

    useEffect(() => {
        getProductsData();
    }, []);

    useEffect(() => {
        const savedToken = localStorage.getItem('token');
        if (savedToken) setToken(savedToken);
    }, []);

    useEffect(() => {
        if (token) {
            getUserCart(token);
        }
    }, [token]);

    const value = {
        products: products.map((product) => ({
            ...product,
            price: product.price
        })),

        token,
        setToken,
        backendUrl,

        currency,
        deliveryFee,
        formatPrice,

        search,
        setSearch,
        isSearchVisible,
        setIsSearchVisible,

        cartItems,
        setCartItems,
        getUserCart,
        addToCart,
        getCartCount,
        updateQuantity,
        getCartAmount,

        navigate,
    }

    return (
        <ShopContext.Provider value={value}>
            {children}
        </ShopContext.Provider>
    )
}

export default ShopContextProvider;

