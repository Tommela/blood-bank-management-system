import axios from "axios";
import { useEffect, useState } from "react";
import Spiner from "../Spiner";
import { Modal } from "flowbite-react";

const Userlist = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(false)
  const [userAppointments, setUserAppointments] = useState([]);
  const [openModal, setOpenModal] = useState(false);
  const [search, setSearch] = useState('');
  const [camps, setCamps] = useState([]);

  useEffect(() => {
    setLoading(true);
    axios
        .get("http://localhost:5001/users")
        .then((response) => {
            setUsers(response.data.data);
            setLoading(false);
        })
        .catch((e) => {
            console.log(e);
            setLoading(false);
        })
  }, [])

  useEffect(() => {
    setLoading(true);
    axios
      .get(`http://localhost:5001/camps`)
      .then((response) => {
        setCamps(response.data.data);
        setLoading(false);
      })
      .catch((error) => {
        setLoading(false);
        console.log(error);
      });
  }, []);

  const hospitals = {};
  camps.forEach((camp) => {
    hospitals[camp._id] = camp.name;
  });




    const handleUserAppointment = async (id) => {
      setLoading(true);
      await axios
        .get("http://localhost:5001/appointments")
        .then((response) => {
          const filtered = response.data.data.filter(appointment => appointment.userId === id);
          setUserAppointments(filtered);
          setOpenModal(!openModal)
          setLoading(false);
        })
        .catch((e) => {
          console.error(e);
          setLoading(false);
        });
    };

    const handleSearch = (e) => {
      setSearch(e.target.value);
    };
  
    const filteredusers = users.filter(user =>
      user.name.toLowerCase().includes(search.toLowerCase())
    );
  // http://localhost:5001/users
  return (
    <div className=' p-7'>
      <div className="">
        <h1 className=" text-4xl uppercase font-thin text-red-700">
         User List
        </h1>
        <hr className=" border border-red-950 mb-10" />
        <input type="text" placeholder="Search User Name" value={search} onChange={handleSearch} className="mb-4 p-2 px-4 w-1/3 border border-gray-300 rounded-md" />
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
                <th scope="col" className="px-6 py-3 ">
                  Appointments
                </th>
              </tr>
            </thead>
            <tbody>
              
              {loading ? (
                <Spiner />
              ) : (
                <>
                {filteredusers.map((user, index) => (
                  <>
                     <tr className="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
                       <th
                         scope="row"
                         className="text-sm px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white"
                       > {index + 1} </th>
                       <td className="px-6 py-4"> <img className=" h-20 w-32 object-cover" src={`http://localhost:5001/${user?.imageUrl}`} alt="" /> </td>
                       <td className="px-6 py-4 "> {user.name} </td>
                       <td className="px-6 py-4 ">
                        {user.email}
                       </td>
                       <td className="px-4 py-4 uppercase">{user.age}</td>
                       <td className="px-6 py-4 uppercase">{user.gender}</td>
                       <td className="px-6 py-4 uppercase font-bold">{user.phone}</td>
                       <td onClick={() => handleUserAppointment(user._id)} className=" cursor-pointer px-4 py-2 uppercase "> 
                       <div className="bg-red-700 text-center text-white rounded-lg py-2">check</div> </td>
                     </tr>
                  </>
                ))}
                </>
              )}
            </tbody>
          </table>
        </div>
      </div>
      <Modal show={openModal} onClose={() => setOpenModal(!openModal)}>
          <Modal.Header className=" uppercase font-mono"> All appointments info </Modal.Header>
          <Modal.Body>
           {userAppointments && (
           <div className="">
           <div className="relative overflow-x-auto shadow-md sm:rounded-lg">
            <table className="w-full text-sm text-left rtl:text-right text-gray-500 dark:text-gray-400">
              <thead className="text-xs text-gray-700 uppercase bg-gray-50 dark:bg-gray-700 dark:text-gray-400">
                <tr>
                  <th scope="col" className="px-6 py-3">
                    No
                  </th>
                  <th scope="col" className="px-6 py-3">
                    Blood Type
                  </th>
                  <th scope="col" className="px-6 py-3">
                    Type
                  </th>
                  {/* colspan="2" */}
                  <th scope="col" className="px-6 py-3 ">
                    Status
                  </th>
                  <th scope="col" className="px-6 py-3 ">
                    Date
                  </th>
                  <th scope="col" className="px-6 py-3 ">
                    Hospital
                  </th>
                </tr>
              </thead>
              <tbody>
                {loading ? (
                  <Spiner />
                ) : (
                  <>
                  {userAppointments.map((appointment, index) => (
                    <>
                       <tr className="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
                         <th
                           scope="row"
                           className="text-sm px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white"
                         > {index + 1} </th>
                         <td className="px-4 py-4 uppercase">{appointment.bloodType}</td>
                         <td className="px-4 py-4 uppercase">{appointment.type}</td>
                         <td className="px-6 py-4 uppercase">{appointment.action}</td>
                         <td className="px-6 py-4 uppercase"> {new Date(appointment.createdAt).toLocaleDateString('en-US', {
                              day: '2-digit',
                              month: 'long',
                              year: 'numeric'
                          })}</td>
                          
                          <td className="px-6 py-4 uppercase">
                          {hospitals[appointment.hospitalId] || 'Unknown'} 
                          </td>
                      
                       </tr>
                    </>
                  ))}
                  </>
                )}
              </tbody>
            </table>
           </div>
           </div>
           )}
          </Modal.Body>
       </Modal>
    </div>
  )
}

export default Userlist