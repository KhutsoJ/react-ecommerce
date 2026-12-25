import React from 'react'
import { useContext, useEffect } from 'react';
import { ShopContext } from '../context/ShopContext'
import { useSearchParams } from 'react-router-dom';
import { toast } from 'react-toastify';
import axios from "axios";

const Verify = () => {

    const { navigate, token, setCartItems, getUserCart, backendUrl } = useContext(ShopContext);
    const [searchParams, setSearchParams] = useSearchParams();

    const orderId = searchParams.get('orderId');
    const reference = searchParams.get('reference');


    const verifyPayment = async () => {
        try {
            if (!token) {
                return null;
            }

            const response = await axios.post(backendUrl + '/api/order/verifyPaystack', { reference, orderId }, { headers: { token } });
            if (response.data.success) {
                await getUserCart(token);
                navigate('/orders');
            } else {
                navigate('/cart');
            }

        } catch (error) {
            console.log(error);
            toast.error(error.message);
        }
    }

    useEffect(() => {

        verifyPayment();
    }, [token]);

    return (
        <div>

        </div>
    )
}

export default Verify
