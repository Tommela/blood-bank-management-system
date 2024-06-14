import { FaFacebook, FaInstagram, FaTelegramPlane } from "react-icons/fa";
import contactus from "../../assets/images/co.jpg";
import emailjs from '@emailjs/browser';
import { useEffect, useRef } from "react";
import { motion } from "framer-motion";

const ContactUs = () => {
  const formRef = useRef();

  useEffect(() => {
    emailjs.init("73Olbac0t8GilJGhd");
  }, []);

  const sendMail = (e) => {
    e.preventDefault();

    const form = formRef.current;
    const params = {
      from_name: form["namename"].value,
      message: form["message"].value,
    };
    emailjs.send("service_f5hhnnp", "template_nmfvtjt", params).then(function(res) {
      alert("Success!" + res.status);
    });
  };


  return (
    <>
      <motion.div 
      id="ContactUs" className="px-12 lg:px-32 py-20 mb-20 mt-20 bg-red-700 ">
        <motion.div 
         initial={{ scale: 0.5, y: 200 }} 
         whileInView={{ scale: 1, y: 0 }}
         exit={{ scale: 0.8, y: -200 }}
         transition={{
           duration: 0.6,
           delay: 0.1
         }}
        className="grid lg:grid-cols-2 grid-cols-1 gap-7 ">
          <div className="flex items-center justify-center">
            <img
              src={contactus}
              alt="ContactUs image"
              className="object-cover lg:h-[500px] w-full rounded-lg"
            />
          </div>
          <form ref={formRef} onSubmit={sendMail} className="relative bg-gray-50 p-5 lg:p-11">
            <div className="">
              <h2 className="text-gray-600 text-4xl font-mono mb-4">Contact Us</h2>
              <p className="text-gray-500 font-light text-xs mb-4">
                Send us a message and we will get back to you as soon as possible.
              </p>
              <input
                id="namename"
                name="namename"
                type="text"
                className="w-full text-gray-600 placeholder-gray-400 shadow-sm bg-transparent text-sm font-normal rounded-sm border border-gray-200 focus:outline-none pl-4 mb-5"
                placeholder="Enter Your Email"
              />
              <textarea
                id="message"
                name="message"
                className="w-full text-gray-600 placeholder-gray-400 bg-transparent text-sm shadow-sm rounded-sm border border-gray-200 focus:outline-none pl-4 mb-7"
                placeholder="Message"
                rows="4"
              />
              <button type="submit" className="w-full py-4 text-white font-semibold transition-all duration-700 hover:bg-gray-600 bg-gray-800 shadow-sm">
                Send
              </button>
              <div className="flex space-x-4 mt-4 ">
                <a href="https://web.telegram.org/a/" className="text-gray-800 hover:text-gray-600">
                  <FaTelegramPlane />
                </a>
                <a href="https://www.instagram.com/" className="text-gray-800 hover:text-gray-600">
                  <FaInstagram />
                </a>
                <a href="https://www.facebook.com/" className=" text-gray-800 hover:text-gray-600">
                  <FaFacebook />
                </a>
              </div>
            </div>
          </form>
        </motion.div>
      </motion.div>
    </>
  );
};

export default ContactUs;



