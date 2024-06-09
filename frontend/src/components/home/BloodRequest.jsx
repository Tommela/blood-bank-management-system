import request from '../../assets/images/request.jpg'; 
import { motion, useTransform, useViewportScroll } from "framer-motion";

const BloodRequest = () => {
    const { scrollYProgress } = useViewportScroll();
    const scale = useTransform(scrollYProgress, [0, 1], [1, 0.5]);
  return (
    <motion.div style={{ scale }} className=" bg-red-700 py-10">
        <div className=" px-12 lg:px-32 pt-5 mb-10 text-white">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                <div className=" flex justify-center items-center">
                    <div className="">
                        <h1 className=" font-mono text-3xl uppercase mb-3 text-justify">Welcome, you can request blood</h1>
                        <p>Hope and Support at Your Hands, Thank you for visiting our blood bank website. Blood donation has the ability to save lives and give hope to people in need, in our opinion. Blood transfusion needs in Myanmar can be met by kind donors. So, you can request blood type you need. We are here for you.</p>
                        <div className=" flex w-full font-mono py-7">
                            <a href='#camp' className='py-2 px-8 rounded-md bg-white text-black mr-4 uppercase'>Request Blood</a>
                            <button className='py-2 px-8 rounded-md bg-white text-black uppercase'>More</button>
                        </div>
                    </div>
                </div>
                <div className="">
                    <div className="">
                        <img className=' object-cover h-96 rounded-md' src={request} alt="" />
                    </div>
                </div>
            </div>
        </div>
    </motion.div>
  )
}

export default BloodRequest