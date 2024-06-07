import axios from "axios";
import { useEffect, useState } from "react";
import Spiner from "../Spiner";
import { Modal } from "flowbite-react";
import { useNavigate } from "react-router-dom";
const Donate = () => {
  const [appointments, setAppointments] = useState([]);
  const [openModal, setOpenModal] = useState(false);
  const [select, setSelected] = useState('');
  const [loading, setLoading] = useState(false);
  const [search, setSearch] = useState('');
  const navigate = useNavigate();
  useEffect(() => {
    setLoading(true);
    axios
        .get("http://localhost:5000/appointments")
        .then((response) => {
            const filtered = response.data.data.filter(appointment => appointment.type === 'donate');
            setAppointments(filtered);
            setLoading(false);
        })
        .catch((e) => {
            console.log(e);
            setLoading(false);
        })
  }, [])

  const fetchAppointments = () => {
    setLoading(true);
    axios
      .get("http://localhost:5000/appointments")
      .then((response) => {
        const filtered = response.data.data.filter(appointment => appointment.type === 'donate');
        setAppointments(filtered);
        setLoading(false);
      })
      .catch((e) => {
        console.log(e);
        setLoading(false);
      });
  };
  const handleEdit = async (appointment) => {
    await setSelected(appointment);
    setOpenModal(!openModal)
  };

  const handleAccept = async () => {
    handleUpdate("accept");
  }
  const handleReset = async () => {
    handleUpdate("pending");
  }
  const handleReject = async () => {
    handleUpdate("reject");
  }

  const handleUpdate = (action) => {
      const data = {
      username: select.username,
      userId: select.userId,
      hospitalId:select.hospitalId,
      bloodType: select.bloodType,
      comment: select.comment,
      type: select.type,
      action: action,
    };
    console.log(data);
    setLoading(true);
    axios
    .put(`http://localhost:5000/appointments/${select._id}`, data)
    .then(() => {
      setLoading(false);
      setOpenModal(false);
      fetchAppointments();
      // navigate("/admin");
    })
    .catch((e) => {
      console.log(e);
      setLoading(false);
    });
  }

  const handleSearch = (e) => {
    setSearch(e.target.value);
  };

  const filteredAppointments = appointments.filter(appointment =>
    appointment.username.toLowerCase().includes(search.toLowerCase()) ||
    appointment.bloodType.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className=" p-7">
      <div className="">
        <h1 className=" text-4xl uppercase font-thin text-red-700">
          Manage Donate
        </h1>
        <hr className=" border border-red-950 mb-10" />
        <input type="text" placeholder="Search Name & Blood Type" value={search} onChange={handleSearch} className="mb-4 p-2 px-4 w-1/3 border border-gray-300 rounded-md" />
        <div className="relative overflow-x-auto shadow-md sm:rounded-lg">
          <table className="w-full text-sm text-left rtl:text-right text-gray-500 dark:text-gray-400">
            <thead className="text-xs text-gray-700 uppercase bg-gray-50 dark:bg-gray-700 dark:text-gray-400">
              <tr>
                <th scope="col" className="px-6 py-3">
                  No
                </th>
                <th scope="col" className="px-6 py-3">
                  Userid
                </th>
                <th scope="col" className="px-6 py-3">
                  Name
                </th>
                <th scope="col" className="px-10 py-3">
                  Hospital ID
                </th>
                <th scope="col" className="px-6 py-3">
                  Blood Type
                </th>
                <th scope="col" className="px-6 py-3">
                  Comment
                </th>
                {/* colspan="2" */}
                <th scope="col" className="px-6 py-3 ">
                  Status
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
                {filteredAppointments.map((appointment, index) => (
                  <>
                     <tr className="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
                       <th
                         scope="row"
                         className="text-sm px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white"
                       > {index + 1} </th>
                       <td className="px-6 py-4"> {appointment.userId} </td>
                       <td className="px-6 py-4"> {appointment.username} </td>
                       <td className="px-6 py-4 w-36">
                        {appointment.hospitalId}
                       </td>
                       <td className="px-4 py-4">{appointment.bloodType}</td>
                       <td className="px-6 py-4">{appointment.comment}</td>
                       <td className="px-6 py-4 uppercase font-bold">{appointment.action}</td>
                       <td onClick={() => handleEdit(appointment)} className="px-6 py-4"> <i className="fa-solid fa-pen-to-square text-blue-700"></i> </td>
                     </tr> 
                  </>
                ))}   
                  <Modal show={openModal} onClose={() => setOpenModal(!openModal)}>
                    <Modal.Header>{select.username}</Modal.Header>
                    <Modal.Body>
                      <div className=" flex justify-center items-center">
                        <button
                          onClick={() => handleAccept()}
                          className=" bg-green-700 text-white py-2 px-5 rounded-md mr-5"
                        >
                          Accept
                        </button>
                        <button
                          onClick={() => handleReset()}
                          className=" bg-orange-500 text-white py-2 px-5 rounded-md mr-5"
                        >
                          Reset
                        </button>
                        <button
                          onClick={() => handleReject()}
                          className=" bg-red-700 text-white py-2 px-5 rounded-md"
                        >
                          Reject
                        </button>
                      </div>
                    </Modal.Body>
                  </Modal>
                </>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Donate;
