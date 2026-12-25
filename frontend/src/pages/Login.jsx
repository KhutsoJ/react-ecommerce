import { useContext, useEffect, useState } from "react"
import { ShopContext } from "../context/ShopContext";
import axios from "axios";
import { toast } from "react-toastify";


const Login = () => {

  const [currentState, setCurrentState] = useState('Login');
  const { token, setToken, navigate, backendUrl } = useContext(ShopContext);

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    toast.dismiss();

    try {
      if (currentState === 'Sign Up') {
        const response = await axios.post(backendUrl + "/api/user/register", { name, email, password });
        if (response.data.success) {
          toast.success('Successfully signed up')
          setToken(response.data.token);
          localStorage.setItem('token', response.data.token);
        } else {
          toast.error(response.data.message);
        }
      } else {
        const response = await axios.post(backendUrl + "/api/user/login", { email, password });
        if (response.data.success) {
          setToken(response.data.token);
          localStorage.setItem('token', response.data.token);
          toast.success('Successfully logged in')
        } else {
          toast.error(`${response.data.msg}`);
        }
      }
    } catch (error) {
      toast.error(error.message);
      console.log(`ERROR REGISTERING THE USER ${error.message}`);
    }
  }


  useEffect(() => {
    if (token) {
      navigate('/');
    }
  }, [token]);
  

  return (
    <form onSubmit={handleSubmit} className="flex flex-col items-center w-[90%] sm:max-w-96 m-auto mt-14 gap-4 text-gray-800">
      <div className="order-1 inline-flex items-center gap-2 mb-2 mt-10">
        <p className="prata-regular text-3xl text-blue-500">{currentState}</p>
        <hr className="border-none h-[1.5px] w-8 bg-red-900" />
      </div>
      {<input tabIndex={currentState === "Login" ? -1 : 0} onChange={(e) => setName(e.target.value)} value={name} type="text" className={`${currentState === "Login" ? "invisible order-5" : "order-2"} w-full px-3 py-2 border border-gray-800`} placeholder="Name" required={currentState === "Sign Up"} />}
      <input onChange={(e) => setEmail(e.target.value)} value={email} type="email" className="order-3 w-full px-3 py-2 border border-gray-800" placeholder="Email" required />
      <input onChange={(e) => setPassword(e.target.value)} value={password} type="password" className="order-4 w-full px-3 py-2 border border-gray-800" placeholder="Password" required />
      <div className="order-6 w-full flex justify-between text-sm -m-2">
        <p className="cursor-pointer hover:text-blue-500">Forgot your password?</p>
        {currentState === "Login"
          ? <p onClick={() => setCurrentState('Sign Up')} className="cursor-pointer hover:text-green-500">Create Account</p>
          : <p onClick={() => setCurrentState('Login')} className="cursor-pointer hover:text-orange-500">Login</p>
        }
      </div>
      <button className="order-7 bg-black text-white font-light px-8 py-2 mt-4">{currentState === "Login" ? "Sign In" : "Register"}</button>
    </form>
  )
}

export default Login
