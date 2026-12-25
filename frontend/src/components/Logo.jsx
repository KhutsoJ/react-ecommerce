import { Link } from 'react-router-dom'

const Logo = () => {
    return (
        <Link to='/' onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
            <h1 className="text-3xl text-gray-700 prata-regular">
                <span className="text-blue-500 prata-regular">Draft</span>zero
                <span className="text-red-500 prata-regular"> .</span>
            </h1>
        </Link>
    )
}

export default Logo
