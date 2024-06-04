import axios from "axios";
import { useEffect, useState } from "react";
import Spiner from "../Spiner";

const Userlist = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(false)
  useEffect(() => {
    setLoading(true);
    axios
        .get("http://localhost:5000/users")
        .then((response) => {
            setUsers(response.data.data);
            setLoading(false);
        })
        .catch((e) => {
            console.log(e);
            setLoading(false);
        })
  }, [])
  // http://localhost:5000/users
  return (
    <div className=' p-7'>
      <div className="">
        <h1 className=" text-4xl uppercase font-thin text-red-700">
         User List
        </h1>
        <hr className=" border border-red-950 mb-10" />
        <div className="relative overflow-x-auto shadow-md sm:rounded-lg">
          <table className="w-full text-sm text-left rtl:text-right text-gray-500 dark:text-gray-400">
            <thead className="text-xs text-gray-700 uppercase bg-gray-50 dark:bg-gray-700 dark:text-gray-400">
              <tr>
                <th scope="col" className="px-6 py-3">
                  No
                </th>
                <th scope="col" className="px-6 py-3">
                  Profile
                </th>
                <th scope="col" className="px-6 py-3">
                  Name
                </th>
                <th scope="col" className="px-10 py-3">
                  Email
                </th>
                <th scope="col" className="px-6 py-3">
                  DOB
                </th>
                <th scope="col" className="px-6 py-3">
                  Gender
                </th>
                {/* colspan="2" */}
                <th scope="col" className="px-6 py-3 ">
                  Phone
                </th>
                <th colSpan={2} scope="col" className="px-6 py-3 ">
                  Edit
                </th>
              </tr>
            </thead>
            <tbody>
              
              {loading ? (
                <Spiner />
              ) : (
                <>
                {users.map((user, index) => (
                  <>
                     <tr className="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
                       <th
                         scope="row"
                         className="text-sm px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white"
                       > {index + 1} </th>
                       <td className="px-6 py-4"> <img className=" h-20 w-32 object-cover" src={`http://localhost:5000/${user?.imageUrl}`} alt="" /> </td>
                       <td className="px-6 py-4 "> {user.name} </td>
                       <td className="px-6 py-4 ">
                        {user.email}
                       </td>
                       <td className="px-4 py-4 uppercase">{user.age}</td>
                       <td className="px-6 py-4 uppercase">{user.gender}</td>
                       <td className="px-6 py-4 uppercase font-bold">{user.phone}</td>
                       <td className="px-6 py-4 uppercase font-bold"> Edit </td>
                     </tr>
                  </>
                ))}
                </>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}

export default Userlist