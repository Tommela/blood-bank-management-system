import aboutus from '../../assets/images/about.jpg'
import { motion } from 'framer-motion';
const AboutUs = () => {
    return (
      <div 
      
      id="AboutUs" className=" px-12 lg:px-32 py-10 mb-10">
          <motion.div 
          initial={{ scale: 0.8, y: 200 }} 
          whileInView={{ scale: 1, y: 0 }}
          exit={{ scale: 0.8, y: -200 }}
          transition={{
            duration: 0.5,
            delay: 0.1
          }}
          className="grid grid-cols-1 md:grid-cols-2 gap-7 mt-6">
            <div>
              <h1 className="text-4xl font-bold text-black font-mono">About Us</h1>
              <h1 className="text-3xl font-bold text-black font-mono">Journey</h1>
              <p className="text-gray-800 mt-4">
              A vital component of the healthcare ecosystem, the Blood Bank 
              is made to guarantee the effective and secure gathering, storing, and distribution of blood and blood products. 
              </p>
              <div className="grid grid-cols-2 gap-4 mt-4">
                <div>
                  <hr className="border-t-4 border-yellow-500" />
                  <h3 className="text-lg font-bold mt-2">Since 1996</h3>
                  <p>Founded in 1996, the Blood Bank Management System</p>
                  <hr className="border-t-4 border-yellow-500 mt-4" />
                  <h3 className="text-lg font-bold mt-2">Over 2.5M appoinments </h3>
                  <p>Our Blood Bank System make over 2.5M of donations & requests</p>
                </div>
                <div>
                  <hr className="border-t-4 border-yellow-500" />
                  <h3 className="text-lg font-bold mt-2">Awards</h3>
                  <p> - Rating ⭐⭐⭐⭐ </p>
                  <p> - Approved by Goverments & WHO </p>
                  <hr className="border-t-4 border-yellow-500 mt-4" />
                  <h3 className="text-lg font-bold mt-2">99% Success</h3>
                  <p> - We enhance our business and offer a hand to users from afar. </p>
                  <p> - Our system's security is safe and high-performance. </p>
                </div>
              </div>
            </div>
            <div>
              <img src={aboutus} alt="About Us" style={{ width: '100%', height: '500px', objectFit: 'cover' }} className="rounded-lg shadow-md"/>
            </div>
          </motion.div>
      </div>
    );
  };
  
  export default AboutUs;