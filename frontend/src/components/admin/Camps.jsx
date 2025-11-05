import axios from 'axios';
import { useEffect, useState } from 'react'
import Spiner from "../Spiner"
import { Link } from 'react-router-dom';
const Camps = () => {
  const [camps, setCamps] = useState([]);
  const [loading, setLoading] = useState(false);
  const [search, setSearch] = useState('');


  useEffect(() => {
    setLoading(true);
    axios
      .get("http://localhost:5001/camps")
      .then((response) => {
        setCamps(response.data.data)
        setLoading(false);
      })
      .catch((e) => {
        console.log(e);
        setLoading(false);
      });
  }, []);

  const handleSearch = (e) => {
    setSearch(e.target.value);
  };

  const filteredCamps = camps.filter(camp =>
    camp.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className=' p-7'>
      {loading ? (
        <Spiner />
      ) : (
        <div className="">
        <h1 className=' text-4xl uppercase font-thin text-red-700'>Camp</h1>
        <hr className=' border border-red-950 mb-10' />
        <input type="text" placeholder="Search Hospital or Camp" value={search} onChange={handleSearch} className="mb-4 p-2 px-4 w-1/3 border border-gray-300 rounded-md" />
        <div className=" my-5 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {filteredCamps.map((camp) => (
           <>
            <div className=" bg-slate-50 p-5 rounded-xl shadow-lg">
               <div>
                 <img className=' rounded-lg object-cover w-full h-72' src={`http://localhost:5001/${camp?.imageUrl}`} alt="" />
               </div>
               <div className="">
                <h2 className=' text-xl mt-3'>{camp.name} </h2>
                <div className="my-2">
                  <p className='text-sm'> <span className=' font-bold uppercase'>Location</span> - {camp.location}</p>
                  <Link to={`/admin/update/${camp._id}`}>
                  <div  className=' text-center text-sm py-2 px-7 bg-slate-900 text-white rounded-md mt-3'>Check Information</div>
                  </Link>
                </div>
               </div>
             </div>
           </>
          ))}
         
        </div>
      </div>
      )}

    </div>
  )
}

export default Camps