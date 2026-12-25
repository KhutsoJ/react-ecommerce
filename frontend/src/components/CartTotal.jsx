import { useContext } from "react"
import { ShopContext } from "../context/ShopContext"
import Title from "./Title"

const CartTotal = () => {

    const { deliveryFee, getCartAmount, formatPrice, getCartCount } = useContext(ShopContext);

    return (
        <div className="w-full">
            <div className="text-2xl">
                <Title text1={'CART'} text2={'TOTAL'} />
            </div>

            <div className="flex flex-col gap-2 mt-2 text-sm">
                <div className="flex justify-between">
                    <p>Subtotal: </p>
                    <p>{formatPrice(getCartAmount())}.00</p>
                </div>
                <hr className="text-gray-300" />
                <div className="flex justify-between">
                    <p>Shipping Fee:</p>
                    <p>{formatPrice(deliveryFee * getCartCount())}.00</p>
                </div>
                <hr className="text-gray-300" />
                <div className="flex justify-between">
                    <b>Total:</b>
                    <b>{getCartAmount() === 0 ? 0 : formatPrice(getCartAmount() + deliveryFee * getCartCount())}.00</b>
                </div>
            </div>
        </div>
    )
}

export default CartTotal
