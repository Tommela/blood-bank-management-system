import axios from "axios";
import { Button, Modal } from "flowbite-react";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useSnackbar } from 'notistack';


const InsertCamp = () => {
  const [openModal, setOpenModal] = useState(false);
  const [name, setName] = useState('');
  const [location, setLocation] = useState('');
  const [description, setDescription] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState(0);
  const [image, setImage] = useState('');
  const [userLength, setUsersLength] = useState('');
  const [adminLength, setAdminsLength] = useState('');
  const [appointmentLength, setAppointmentLength] = useState('');
  const [campLength, setCampLength] = useState('');
  const { enqueueSnackbar } = useSnackbar();

  const navigate = useNavigate();

  const [isValid, setIsValid] = useState(true);

  const validateEmail = (email) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };



  const handleInsertCampSubmit = () => {
    const formData = new FormData()
    formData.append('name', name )
    formData.append('location', location)
    formData.append('description', description)
    formData.append('email', email)
    formData.append('phone', phone)
    formData.append('image', image)
    axios
    .post("http://localhost:5001/camps/", formData)
    .then(() => {
      setOpenModal(!openModal);
      navigate("/admin");
      window.location.reload(true);
      enqueueSnackbar("Add Camp Successful!", {variant: 'success'});
    })
    .catch((e) => {
      enqueueSnackbar(e.response.data.message, {variant: 'error'});
      console.log(e);
    });
  }
  useEffect(() => {
    axios
        .get("http://localhost:5001/users")
        .then((response) => {
            setUsersLength(response.data.length);
        })
        .catch((e) => {
            console.log(e);
        })
  }, [])

  useEffect(() => {
    axios
      .get("http://localhost:5001/camps")
      .then((response) => {
        setCampLength(response.data.length);
      })
      .catch((e) => {
        console.log(e);
      });
  }, []);

  useEffect(() => {
    axios
        .get("http://localhost:5001/admins")
        .then((response) => {
            setAdminsLength(response.data.length);
        })
        .catch((e) => {
            console.log(e);
        })
  }, [])

  useEffect(() => {
    axios
      .get("http://localhost:5001/appointments")
      .then((response) => {
        setAppointmentLength(response.data.length);
      })
      .catch((e) => {
        console.log(e);
      });
  }, []);

  const handleInsertCamp = () => {
    setOpenModal(!openModal)
  }
  return (
    <>
      <h2 className=" text-2xl uppercase font-thin text-red-700">
        Add New Hospitals or Camps
      </h2>
      <div className=" grid grid-cols-1 xl:grid-cols-2 gap-10 ">
        <div className=" bg-slate-50 rounded-lg p-5 shadow-lg sm:flex justify-center items-center">
            <img className=" rounded-md h-40 object-cover w-full" src="https://i.pinimg.com/564x/32/26/fa/3226fae8c2fd31e1c49f441c36ed100c.jpg" alt="" />
            <div className="flex flex-col justify-between p-4 leading-normal">
                <h5 className="mb-2 text-2xl font-bold tracking-tight text-gray-900 dark:text-white">Add new Hostpitals or Camps</h5>
                <p className="mb-3 font-normal text-gray-700 dark:text-gray-400">Here is a button to add new hospitals or camps.</p>
                <div onClick={handleInsertCamp} className="cursor-pointer py-2 bg-red-700 text-center text-white rounded-md text-sm">Add New Hospitals or Camps</div>
            </div>
        </div>
        <div className=" bg-slate-50 rounded-lg p-5 shadow-lg">
            <h5 className="mb-2 text-2xl font-bold tracking-tight text-gray-900 dark:text-white">Mini Dashboard</h5>
             <div className=" grid grid-cols-2 gap-5 text-white"  >
              <div className="p-7 bg-black rounded-md">Users {userLength}</div>
              <div className="p-7 bg-black rounded-md">Admins {adminLength}</div>
              <div className="p-7 bg-black rounded-md">Appointments {appointmentLength}</div>
              <div className="p-7 bg-black rounded-md">Camps {campLength}</div>
             </div>
        </div>
      </div>
      <Modal show={openModal} onClose={() => setOpenModal(false)}>
        <Modal.Header className=" uppercase">Add New Hospital or Camp</Modal.Header>
        <Modal.Body>
          <div className="space-y-6">
            <input onChange={(e) => setName(e.target.value)} type="text" className="block w-full p-2 text-gray-900 border border-gray-300 rounded-lg bg-gray-50 text-base focus:ring-blue-500 focus:border-blue-500" placeholder="Enter Hospital or Camp Name" />
            <input onChange={(e) => setDescription(e.target.value)} type="text" className="block w-full p-2 text-gray-900 border border-gray-300 rounded-lg bg-gray-50 text-base focus:ring-blue-500 focus:border-blue-500" placeholder="Description" />
            <input onChange={(e) => setLocation(e.target.value)} type="text" className="block w-full p-2 text-gray-900 border border-gray-300 rounded-lg bg-gray-50 text-base focus:ring-blue-500 focus:border-blue-500" placeholder="Location" />
            <input  onChange={(e) => {
              const value = e.target.value;
              setEmail(value);
              setIsValid(validateEmail(value));
            }} 
            type="email" className="block w-full p-2 text-gray-900 border border-gray-300 rounded-lg bg-gray-50 text-base focus:ring-blue-500 focus:border-blue-500" placeholder="Email" />
            {!isValid && <p className="text-red-500 text-sm">Please enter a valid email address.</p>}
            <input onChange={(e) => setPhone(e.target.value)} type="number" className="block w-full p-2 text-gray-900 border border-gray-300 rounded-lg bg-gray-50 text-base focus:ring-blue-500 focus:border-blue-500" placeholder="Phone Number" />
            <input onChange={(e) => setImage(e.target.files[0])} className="block w-full text-sm text-gray-900 border border-gray-300 rounded-lg cursor-pointer bg-gray-50 dark:text-gray-400 focus:outline-no" id="file_input" type="file" />
          </div>
        </Modal.Body>
        <Modal.Footer>
          <Button onClick={handleInsertCampSubmit}>Add</Button>
          <div  className=" text-white py-2 px-4 rounded-lg bg-red-700 hover:bg-red-800" onClick={handleInsertCamp}>
            Cancel
          </div>
        </Modal.Footer>
      </Modal>
    </>
  );
};

export default InsertCamp;
