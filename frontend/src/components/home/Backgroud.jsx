import backgroundImage from '../../assets/images/donate.jpg'; 
import { motion, useTransform, useViewportScroll } from "framer-motion";
const Backgroud = () => {
  const { scrollYProgress } = useViewportScroll();
  const scale = useTransform(scrollYProgress, [0, 1], [1, 0.5]);
  return (
    <motion.div style={{ scale }} className=" px-12 lg:px-32 py-5 my-3 ">
        <div className=" relative">
            <img src={backgroundImage} className=" w-full h-[600px] rounded-xl object-cover"/>
            <div className="text-black text-2xl md:text-3xl absolute inset-0 flex items-center left-3 right-3  ">
              <div className=" bg-white w-[600px] md:p-5 rounded-xl p-3">
                <p className=' uppercase'>
                 Do u wanna donate blood to necessary people? Looking forward a donating camp?
                </p>
                <div className="flex justify-center mt-5">
                  <a
                    href="#camp"
                    className="select-none rounded-lg bg-rose-500 py-2 px-6 text-center align-middle font-sans text-sm font-bold uppercase text-white transition-all hover:bg-white hover:text-black focus:ring focus:ring-gray-300 active:opacity-85 disabled:pointer-events-none disabled:opacity-50 disabled:shadow-none"
                  >
                   Donate
                  </a>
                </div>
              </div>
            </div>
            <div className=" absolute bg-rose-900 inset-0 h-10 w-10 rounded-full top-2 left-2 flex justify-center text-center items-center">
             <div className="relative">
             <i className="fa-solid fa-hospital text-white text-2xl"></i>
             </div>
            </div>
        </div>
    </motion.div>
  )
}

export default Backgroud