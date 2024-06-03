

const Intro = () => {
  return (
    <div className=" px-12 lg:px-32 pt-5 mb-5 ">
        <div className=" grid grid-cols-1 md:grid-cols-3 py-12">
        <div className=" text-6xl text-start font-mono">
            Get <br></br>{" "}
            <span className=" text-5xl text-rose-800 uppercase">
            Purify-Blood
            </span>{" "}
            Banking
        </div>
        <div className=" col-span-2 flex justify-center">
           <div className=" ">
           <div className="flex sm:flex-row flex-col sm:items-center h-full pt-14">
            <div className=" w-2/3">
                <h2 className=" font-mono text-xl font-bold">
                What are avaliable
                </h2>
                Lorem ipsum dolor, sit amet consectetur adipisicing elit.
                Molestias eum atque totam assumenda doloremque sapiente
                voluptatibus molestiae explicabo, vero iusto.
            </div>
            <div className=" w-1/3">
                <button className=" bg-rose-700 text-white py-2 px-12 rounded-full mt-5 transition delay-150 duration-300 ease-in-out hover:scale-110">
                Explore
                </button>
            </div>
            </div>
           </div>
        </div>
        </div>
    </div>
  )
}

export default Intro