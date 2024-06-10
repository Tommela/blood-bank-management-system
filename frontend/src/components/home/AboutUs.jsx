import aboutus from '../../assets/images/about.jpg'
import { motion } from 'framer-motion';
const AboutUs = () => {
    return (
      <motion.div 
      initial={{ scale: 0.8, y: 200 }} 
      whileInView={{ scale: 1, y: 0 }}
      exit={{ scale: 0.8, y: -200 }}
      transition={{
        duration: 0.5,
        delay: 0.1
      }}
      id="AboutUs" className=" px-12 lg:px-32 py-10 mb-10">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-7 mt-6">
            <div>
              <h1 className="text-4xl font-bold text-black">Our Architectural</h1>
              <h1 className="text-4xl font-bold text-black">Journey</h1>
              <p className="text-gray-800 mt-4">
                Founded with a belief in the transformative power of architecture, VerdeVista Design Group traces its roots
                back to a small team with big dreams.
              </p>
              <div className="grid grid-cols-2 gap-4 mt-4">
                <div>
                  <hr className="border-t-4 border-yellow-500" />
                  <h3 className="text-lg font-bold mt-2">50+ years</h3>
                  <p>of shaping architectural landscapes.</p><br></br>
                  <hr className="border-t-4 border-yellow-500 mt-4" />
                  <h3 className="text-lg font-bold mt-2">100+ Projects</h3>
                  <p>successfully delivered with excellence.</p>
                </div>
                <div>
                  <hr className="border-t-4 border-yellow-500" />
                  <h3 className="text-lg font-bold mt-2">20+ Awards</h3>
                  <p>won, underscoring our dedication to innovative solutions.</p>
                  <hr className="border-t-4 border-yellow-500 mt-4" />
                  <h3 className="text-lg font-bold mt-2">99% Success</h3>
                  <p>rate reflects our client-centric approach.</p>
                </div>
              </div>
            </div>
            <div>
              <img src={aboutus} alt="About Us" style={{ width: '100%', height: '500px', objectFit: 'cover' }} className="rounded-lg shadow-md"/>
            </div>
          </div>
      </motion.div>
    );
  };
  
  export default AboutUs;