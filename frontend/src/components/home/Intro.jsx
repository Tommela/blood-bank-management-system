import { motion, useTransform, useViewportScroll } from "framer-motion";

const Intro = () => {
  const { scrollYProgress } = useViewportScroll();
  const scale = useTransform(scrollYProgress, [0, 1], [1, 0.3]);
  return (
    <motion.div style={{ scale }} className=" px-12 lg:px-32 pt-5 mb-5 ">
        <div id="Home" className=" grid grid-cols-1 md:grid-cols-3 py-12">
        <motion.div
        initial={{x: -500}}
        animate={{x: 0}}
        transition={{
          duration: "0.5",
          delay: "0.3"
        }}
        className=" text-6xl text-start font-mono">
            Get <br></br>{" "}
            <span className=" text-5xl text-rose-800 uppercase">
            Purify-Blood
            </span>{" "}
            Banking
        </motion.div>
        <div 
        className=" col-span-2 flex justify-center">
           <div className=" ">
           <div className="flex sm:flex-row flex-col sm:items-center h-full pt-14">
            <motion.div
             initial={{y: -500}}
             animate={{y: 0}}
             transition={{
               duration: 0.5,
               delay: 0.7
             }}
            className=" w-2/3">
                <h2 className=" font-mono text-xl font-bold">
                The Power Of Donation Blood : Saving Lives
                </h2>
                The goal of our blood bank management system is to help blood donors and receivers communicate with each other in Myanmar. People can now register as blood donors and submit forms about their blood types, hospital locations, and messages. And also the receivers can request blood from donors. We made this system user-friendly.
            </motion.div>
            <motion.div
             initial={{x: 500}}
             animate={{x: 0}}
             transition={{
               duration: "0.5",
               delay: "1"
             }}
            className=" w-1/3">
                <button className=" bg-rose-700 text-white py-2 px-12 rounded-full mt-5 transition delay-150 duration-300 ease-in-out hover:scale-110">
                <a href="#AboutUs">Read More</a>
                </button>
            </motion.div>
            </div>
           </div>
        </div>
        </div>
    </motion.div>
  )
}

export default Intro