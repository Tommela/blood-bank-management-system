import backgroundImage from '../../assets/images/background.jpg'; 
const Backgroud = () => {
  return (
    <div className=" px-12 lg:px-32 pt-5 mb-10">
        <div className=" relative">
            <img src={backgroundImage} className=" w-full h-[500px] rounded-sm object-cover"/>
            <div className="text-black text-2xl md:text-3xl absolute inset-0 flex items-center left-3 right-3  ">
              <div className=" bg-white w-[600px] md:p-5 rounded-xl p-3">
                <p className=' uppercase'>
                 Do u wanna donate blood to necessary people? Looking forward a donating camp?
                </p>
                <div className="flex justify-center mt-5">
                  <a
                    href=""
                    className="select-none rounded-lg bg-rose-500 py-2 px-6 text-center align-middle font-sans text-sm font-bold uppercase text-white transition-all hover:bg-white hover:text-black focus:ring focus:ring-gray-300 active:opacity-85 disabled:pointer-events-none disabled:opacity-50 disabled:shadow-none"
                  >
                   Donate
                  </a>
                </div>
              </div>
            </div>
        </div>
    </div>
  )
}

export default Backgroud