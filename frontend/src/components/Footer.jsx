import Logo from "./Logo"

const Footer = () => {
    return (
        <footer>
            <div className='flex flex-col sm:grid grid-cols-[3fr_1fr_1fr] gap-14 my-10 mt-40 text-sm'>
                <div>
                    <Logo />
                    <p className='w-full md:w-2/3 text-gray-600'>
                        Lorem ipsum dolor sit amet consectetur adipisicing elit. Nulla, ipsa enim! Quam culpa incidunt voluptatibus accusamus veritatis, fugiat dolor iure neque ducimus ullam possimus maxime illo perspiciatis temporibus impedit cum.
                    </p>
                </div>

                <div>
                    <p className='text-xl font-medium mb-5'>COMPANY</p>
                    <ul className="flex flex-col gap-1 text-gray-600">
                        <li>Home</li>
                        <li>About us</li>
                        <li>Delivery</li>
                        <li>Privary policy</li>
                    </ul>
                </div>
                <div>
                    <p className='text-xl font-medium mb-5'>GET IN TOUCH</p>
                    <ul className="flex flex-col gap-1 text-gray-600">
                        <li>+27-022-330-4404</li>
                        <li>contact@draftzero.com</li>
                    </ul>
                </div>
            </div>

            <div>
                <hr />
                <p className="py-5 text-sm text-center">Copyright 2026@draftzero.com All rights reserved.</p>
            </div>

        </footer>
    )
}

export default Footer
