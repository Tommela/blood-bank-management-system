import InsertCamp from "./InsertCamp"
import { useEffect, useState } from 'react'
import axios from 'axios';
import Spiner from "../Spiner";
import { Link } from "react-router-dom";


const Dashboard = () => {
    const [camps, setCamps] = useState([]);
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        setLoading(true);
        axios
          .get("http://localhost:5000/camps")
          .then((response) => {
            setCamps(response.data.data)
            setLoading(false);
          })
          .catch((e) => {
            console.log(e);
            setLoading(false);
          });
      }, []);
    
  return (
    <div className=" p-7">
       <h1 className=' text-4xl uppercase font-thin text-red-700'>dashboard</h1>
       <p>Lorem, ipsum dolor sit amet consectetur adipisicing elit. Nesciunt, atque vero distinctio quidem eius commodi illum laboriosam unde tempora voluptate?</p>
       <hr className=' border border-red-950 mb-10' />
       <InsertCamp />
       <h2 className=" text-2xl uppercase font-thin text-red-700 mt-10 mb-5">Coperated Hospitals & Camps</h2>
       <p className=" my-5" >Lorem, ipsum dolor sit amet consectetur adipisicing elit. Nesciunt, atque vero distinctio quidem eius commodi illum laboriosam unde tempora voluptate?</p>
      {loading ? <Spiner /> :(
        <div className="relative overflow-x-auto shadow-md sm:rounded-lg">
            <table className="w-full text-sm text-left rtl:text-right text-gray-500 dark:text-gray-400">
                <thead className="text-xs text-gray-700 uppercase bg-gray-50 dark:bg-gray-700 dark:text-gray-400">
                    <tr>
                        <th scope="col" className="px-6 py-3">
                            Name
                        </th>
                        <th scope="col" className="px-6 py-3">
                        Image
                        </th>
                        <th scope="col" className="px-6 py-3">
                            Location
                        </th>
                        <th scope="col" className="px-10 py-3">
                            Description
                        </th>
                        <th scope="col" className="px-6 py-3">
                            Email
                        </th>
                        <th scope="col" className="px-6 py-3">
                            Phone
                        </th>
                        <th colSpan="2" scope="col" className="px-6 py-3 ">
                        Action
                        </th>
                    </tr>
                </thead>
                <tbody>
                    {camps.map((camp) => (
                      <>
                         <tr className="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
                           <th scope="row" className="text-sm px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
                               {camp.name}
                           </th>
                           <td className="px-6 py-4">
                               <img className=" h-20 w-32 object-cover" src={`http://localhost:5000/${camp?.imageUrl}`} alt="" />
                           </td>
                           <td className="px-6 py-4">
                               {camp.location}
                           </td>
                           <td className="px-6 py-4 w-36">
                                <textarea id="message" rows="2" className=" w-44 text-sm text-gray-900 bg-gray-50 rounded-lg border border-gray-300 focus:ring-blue-500 focus:border-blue-500 " placeholder="Write your thoughts here...">
                                {camp.description}
                                </textarea>
                           </td>
                           <td className="px-4 py-4">
                               {camp.email}
                           </td>
                           <td className="px-6 py-4">
                               {camp.phone}
                           </td>
                           <td className="px-6 py-4">
                            <Link to={`/admin/update/${camp._id}`}>
                                <button className="font-medium text-blue-600 dark:text-blue-500 hover:underline">Edit</button> 
                            </Link>
                           </td>
                           </tr>
                      </>
                    ))}
                    
                 
                </tbody>
            </table>
        </div>
      )}
      
      
    </div>
  )
}

export default Dashboard