import { FaFacebook, FaInstagram,FaTelegramPlane } from 'react-icons/fa';
import  contactus from '../../assets/images/contactus.jpg';
const ContactUs = () => {
  return (
      <div className="px-12 lg:px-32 py-10 mb-10 bg-red-700">
        <div className="grid lg:grid-cols-2 grid-cols-1 gap-7">
        <div className=" flex items-center justify-center">
            <img
              src={contactus}
              alt="ContactUs image"
              className=" object-cover lg:h-[500px] w-full rounded-lg"
            />  
          </div>
          <form className='relative bg-gray-50 p-5 lg:p-11'>
          <div className="">
            <h2 className="text-gray-600 text-4xl font-mono mb-4">
              Contact Us
            </h2>
            <p className="text-gray-500 font-light text-xs mb-4">
            Send us a message and we will get back to you as soon as possible.
            </p>
            <input
              type="text"
              className="w-full text-gray-600 placeholder-gray-400 shadow-sm bg-transparent text-sm font-normal rounded-sm border border-gray-200 focus:outline-none pl-4 mb-5"
              placeholder="Email"
            />
            {/* <input
              type="text"
              className="w-full text-gray-600 placeholder-gray-400 shadow-sm bg-transparent text-sm font-sm rounded-sm border border-gray-200 focus:outline-none pl-4 mb-5"
              placeholder="Phone"
            /> */}
            
            <textarea
              className="w-full text-gray-600 placeholder-gray-400 bg-transparent text-sm shadow-sm rounded-sm border border-gray-200 focus:outline-none pl-4 mb-7"
              placeholder="Message"
              rows="4"
            />
            
            <button className="w-full py-4 text-white font-semibold transition-all duration-700 hover:bg-gray-600 bg-gray-800 shadow-sm">
              Send
            </button>
            <div className="flex space-x-4 mt-4 ">
                <a className="text-gray-800 hover:text-gray-600">
                  <FaTelegramPlane  />
                </a>
                <a  className="text-gray-800 hover:text-gray-600">
                  <FaInstagram  />
                </a>
                <a className=' text-gray-800 hover:text-gray-600'>
                  <FaFacebook />
                </a>
            </div>
          </div>
          </form>
        </div>
      </div>
  );
};

export default ContactUs;
