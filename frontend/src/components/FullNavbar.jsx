import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useUser } from '../context/UserContext';
const FullNavbar = () => {
  const {currentUser, logout} = useUser()
  const [isOpen, setIsOpen] = useState(false);
  const navigate = useNavigate();
  const handleSignin = async (e) => {
    e.preventDefault();
    navigate('/register')
  }
  const handleAdminRoute = async (e) => {
    e.preventDefault();
    navigate('/admin')
  }

  const handleBar = () => {
      setIsOpen(!isOpen);
  };
  return (
    <nav className="bg-white dark:bg-gray-900  w-full border-b border-gray-200 dark:border-gray-600 px-4">
      <div className="flex flex-wrap items-center justify-between p-4">
      <a href="https://flowbite.com/" className="flex items-center space-x-3 rtl:space-x-reverse ">
            <img src="https://i.pinimg.com/564x/25/ac/cb/25accbf9cc986dd278fc101f14d09236.jpg" className="h-8 w-8 border-2 border-green-800 rounded-full" alt="Flowbite Logo" />
            <span className="self-center text-2xl font-semibold whitespace-nowrap dark:text-white font-mono uppercase text-rose-900">Blood Bank</span>
      </a>
      <button className=' md:hidden' onClick={handleBar}><i className="fa-solid fa-bars"></i></button>
      <div className={`w-full md:block md:w-auto ${isOpen ? 'block' : 'hidden'}`}>
      <ul className="font-medium flex flex-col md:items-center p-4 md:p-0 mt-4 border border-gray-100 rounded-lg bg-gray-50 md:flex-row md:space-x-8 rtl:space-x-reverse md:mt-0 md:border-0 md:bg-white dark:bg-gray-800 md:dark:bg-gray-900 dark:border-gray-700">
            <li>
                <a href="#" className="block py-2 px-3 text-white bg-rose-700 rounded md:bg-transparent md:text-rose-700 md:p-0 dark:text-white md:dark:text-rose-500" aria-current="page">Home</a>
            </li>
            <li>
                <a href="#" className="block py-2 px-3 text-gray-900 rounded hover:bg-gray-100 md:hover:bg-transparent md:border-0 md:hover:text-rose-700 md:p-0 dark:text-white md:dark:hover:text-blue-500 dark:hover:bg-gray-700 dark:hover:text-white md:dark:hover:bg-transparent">About</a>
            </li>
            <li>
                <a href="#" className="block py-2 px-3 text-gray-900 rounded hover:bg-gray-100 md:hover:bg-transparent md:border-0 md:hover:text-rose-700 md:p-0 dark:text-white md:dark:hover:text-blue-500 dark:hover:bg-gray-700 dark:hover:text-white md:dark:hover:bg-transparent">Expolre</a>
            </li>
            <li>
                <a href="#" className="block py-2 px-3 text-gray-900 rounded hover:bg-gray-100 md:hover:bg-transparent md:border-0 md:hover:text-rose-700 md:p-0 dark:text-white md:dark:hover:text-blue-500 dark:hover:bg-gray-700 dark:hover:text-white md:dark:hover:bg-transparent">Donate</a>
            </li>
            <li>
                <a href="#" className="block py-2 px-3 text-gray-900 rounded hover:bg-gray-100 md:hover:bg-transparent md:border-0 md:hover:text-rose-700 md:p-0 dark:text-white md:dark:hover:text-blue-500 dark:hover:bg-gray-700 dark:hover:text-white md:dark:hover:bg-transparent">Contact</a>
            </li>
            
            {currentUser ? (
                <li>
                    <button className='block md:bg-black rounded-full md:text-white py-2 md:px-10 px-3' onClick={logout}>Logout</button>
                </li>
            ) : (
                <>
                    <li>
                        <button onClick={handleAdminRoute} className=" uppercase text-rose-500 block py-2 px-3  rounded hover:bg-gray-100 md:hover:bg-transparent md:border-0 md:hover:text-rose-700 md:p-0 dark:text-white md:dark:hover:text-blue-500 dark:hover:bg-gray-700 dark:hover:text-white md:dark:hover:bg-transparent">Member</button>
                    </li>
                    <li>
                        <button className='block md:bg-rose-700 rounded-full md:text-white py-2 md:px-10 px-3' onClick={handleSignin}>Sign-in</button>
                    </li>
                </>
                
            )}
            
        </ul>
      </div>
      
      </div>
    </nav>
  );
}

export default FullNavbar