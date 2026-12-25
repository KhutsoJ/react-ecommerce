import Title from '../components/Title';
import CartTotal from '../components/CartTotal';
import { assets } from '../assets/assets';
import { useContext, useState } from 'react';
import { ShopContext } from '../context/ShopContext';
import { toast } from 'react-toastify';
import axios from 'axios';

const PlaceOrder = () => {
  const { navigate, backendUrl, token, cartItems, setCartItems, getCartCount, getCartAmount, deliveryFee, products } = useContext(ShopContext);

  const [paymentMethod, setPaymentMethod] = useState('cash-on-delivery');
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    street: '',
    city: '',
    province: '',
    zipcode: '',
    country: '',
    phoneNumber: '',
  })


  const handleChange = (event) => {
    const name = event.target.name;

    setFormData(data => ({
      ...data,
      [name]: event.target.value,
    }))
  }

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (getCartCount === 0) {
      toast.error('Your cart is empty');
      return;
    } else if (paymentMethod === 'payfast') {
      toast.warning('Payment method not available');
      return;
    }
    
    try {
      let orderItems = [];

      for (const items in cartItems) {
        for (const item in cartItems[items]) {
          if (cartItems[items][item] > 0) {
            const itemInfo = structuredClone(products.find(product => product._id === items));
            if (itemInfo) {
              itemInfo.size = item;
              itemInfo.quantity = cartItems[items][item];
              orderItems.push(itemInfo);
            }
          }
        }
      }

      let orderData = {
        address: formData,
        items: orderItems,
        amount: getCartAmount() + deliveryFee,
      }

      switch (paymentMethod) {
        // API calls for cash-on-delivery
        case 'cash-on-delivery':
          const response = await axios.post(backendUrl + '/api/order/place', orderData, { headers: { token } });
          if (response.data.success) {
            setCartItems({});
            navigate('/orders');
          } else {
            toast.error(response.data.message);
          }
          break;

        case 'paystack':
          const responsePaystack = await axios.post(backendUrl + '/api/order/paystack', orderData, { headers: { token } });
          if (responsePaystack.data.success) {
            const { session_url } = responsePaystack.data;
            window.location.replace(session_url);
          } else {
            toast.error(responsePaystack.data.message);
          }
          break;

        default:
          break;
      }
    } catch (error) {
      console.log(error);
      toast.error(error.message);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row justify-between gap-4 pt-5 sm:pt-14 mn-h-[80vh] border-t border-gray-300">
      {/* Left Side */}
      <div className="flex flex-col gap-4 w-full sm:max-w-120">
        <div className="text-xl sm:text-2xl my-3">
          <Title text1={'DELIVERY'} text2={'INFORMATION'} />
        </div>
        <div className="flex gap-3">
          <input required onChange={handleChange} name='firstName' value={formData.firstName} className='border border-gray-300 rounded py-1.5 px-3.5 w-full' type="text" placeholder='First name' />
          <input required onChange={handleChange} name='lastName' value={formData.lastName} className='border border-gray-300 rounded py-1.5 px-3.5 w-full' type="text" placeholder='Last name' />
        </div>
        <input required onChange={handleChange} name='email' value={formData.email} className='border border-gray-300 rounded py-1.5 px-3.5 w-full' type="email" placeholder='Email address' />
        <input required onChange={handleChange} name='street' value={formData.street} className='border border-gray-300 rounded py-1.5 px-3.5 w-full' type="text" placeholder='Street address' />
        <div className="flex gap-3">
          <input required onChange={handleChange} name='city' value={formData.city} className='border border-gray-300 rounded py-1.5 px-3.5 w-full' type="text" placeholder='City' />
          <input required onChange={handleChange} name='province' value={formData.province} className='border border-gray-300 rounded py-1.5 px-3.5 w-full' type="text" placeholder='Province' />
        </div>
        <div className="flex gap-3">
          <input required onChange={handleChange} name='zipcode' value={formData.zipcode} className='border border-gray-300 rounded py-1.5 px-3.5 w-full' type="number" placeholder='Zip code' />
          <input required onChange={handleChange} name='country' value={formData.country} className='border border-gray-300 rounded py-1.5 px-3.5 w-full' type="text" placeholder='Country' />
        </div>
        <input required onChange={handleChange} name='phoneNumber' value={formData.phoneNumber} className='border border-gray-300 rounded py-1.5 px-3.5 w-full' type="number" placeholder='Phone number' />
      </div>


      {/* Right Side */}
      <div className="mt-8">
        <div className="mt-8 min-w-80">
          <CartTotal />
        </div>
        <div className="mt-12">
          <Title text1={'PAYMENT'} text2={'METHOD'} />
          {/* Payment Method Selection */}
          <div className="flex gap-3 flex-col lg:flex-row">
            {/* <div onClick={() => setPaymentMethod('stripe')} className="flex items-center gap-3 border p-2 px-3 cursor-pointer">
              <p className={`min-w-3.5 h-3.5 border rounded-full ${paymentMethod === 'stripe' ? 'bg-green-400' : ''}`}></p>
              <img className='h-5 mx-4' src={assets.stripe_logo} alt="Stripe logo" />
            </div> */}
            <div onClick={() => setPaymentMethod('paystack')} className="flex items-center gap-3 border p-2 px-3 cursor-pointer">
              <p className={`min-w-3.5 h-3.5 border rounded-full ${paymentMethod === 'paystack' ? 'bg-green-400' : ''}`}></p>
              <img className='h-5 mx-4' src={assets.paystack_logo} alt="Paystack logo" />
            </div>
            <div onClick={() => setPaymentMethod('payfast')} className="flex items-center gap-3 border p-2 px-3 bg-gray-200 cursor-pointer">
              <p className={`min-w-3.5 h-3.5 border rounded-full ${paymentMethod === 'payfast' ? 'bg-gray-400' : ''}`}></p>
              <img className='h-5 mx-4' src={assets.payfast_logo} alt="Stripe logo" />
            </div>
            <div onClick={() => setPaymentMethod('cash-on-delivery')} className="flex items-center gap-3 border p-2 px-3 cursor-pointer">
              <p className={`min-w-3.5 h-3.5 border rounded-full ${paymentMethod === 'cash-on-delivery' ? 'bg-green-400' : ''}`}></p>
              <p className='text-gray-500 text-sm font-medium mx-4'>CASH ON DELIVERY</p>
            </div>
          </div>
          <div className="w-full text-end mt-8">
            <button type='submit' className='bg-black text-white px-16 py-3 text-sm cursor-pointer'>PLACE ORDER</button>
          </div>
        </div>
      </div>
    </form>
  )
}


export default PlaceOrder
