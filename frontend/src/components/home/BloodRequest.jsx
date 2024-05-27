import backgroundImage from '../../assets/images/background.jpg'; 


const BloodRequest = () => {
  return (
    <div className=" bg-red-700 py-10">
        <div className=" px-12 lg:px-32 pt-5 mb-10 text-white">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                <div className=" flex justify-center items-center">
                    <div className="">
                        <h1 className=" font-mono text-3xl uppercase mb-3 text-justify">Welcome, you can request blood</h1>
                        <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Et nulla ratione officiis velit, id, amet commodi explicabo possimus fuga molestiae, 
                            ipsam adipisci. Placeat aspernatur voluptatibus hic, doloribus at vero veritatis.</p>
                        <div className=" flex w-full font-mono py-7">
                            <button className='py-2 px-8 rounded-md bg-white text-black mr-4 uppercase'>Request Blood</button>
                            <button className='py-2 px-8 rounded-md bg-white text-black uppercase'>More</button>
                        </div>
                    </div>
                </div>
                <div className="">
                    <div className="">
                        <img className=' object-cover h-96 rounded-md' src={backgroundImage} alt="" />
                    </div>
                </div>
            </div>
        </div>
    </div>
  )
}

export default BloodRequest