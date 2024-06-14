import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import Spiner from "../Spiner";
import axios from "axios";
// import updatecamp from "../../assets/images/updatecamp.jpg"

const UpdateCamp = () => {
  const [loading, setLoading] = useState(false);
  const [name, setName] = useState("");
  const [location, setLocation] = useState("");
  const [description, setDescription] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState(0);
  const [image, setImage] = useState("");
  const navigate = useNavigate();
  const { id } = useParams();

  useEffect(() => {
    setLoading(true);
    axios
      .get(`http://localhost:5000/camps/${id}`)
      .then((response) => {
        setName(response.data.name);
        setLocation(response.data.location);
        setDescription(response.data.description);
        setEmail(response.data.email);
        setPhone(response.data.phone);
        setImage(response.data.imageUrl);
        setLoading(false);
      })
      .catch((error) => {
        setLoading(false);
        console.log(error);
      });
  }, []);

  const handleUpdateCamp = () => {
    const formData = new FormData()
    formData.append('name', name )
    formData.append('location', location)
    formData.append('description', description)
    formData.append('email', email)
    formData.append('phone', phone)
    formData.append('imageUrl', image)
    setLoading(true);
    axios
    .put(`http://localhost:5000/camps/${id}`, formData)
    .then(() => {
      setLoading(false);
      navigate("/admin");
    })
    .catch((e) => {
      console.log(e);
      setLoading(false);
    });
  }
  const handleDelete = () => {
    setLoading(true);
    axios
      .delete(`http://localhost:5000/camps/${id}`)
      .then(() => {
        setLoading(false);
        navigate('/admin');
      })
      .catch((e) => {
        setLoading(false);
        console.log(e);
      });
  }

  const handleAdminRoute = () => {
    navigate('/admin')
  }

  return (
    <>
      {loading ? <Spiner /> : ""}
      <div className="">
      <div onClick={handleAdminRoute} className=" bg-slate-700 py-3 text-white px-4 uppercase text-xl"><i className="fa-solid fa-left-long"></i></div>
          <div className=" relative">
          {/* <img className=" h-screen w-full  rounded-sm object-cover" src={updatecamp} alt=""/> */}
          <div className="absolute inset-0  grid grid-cols-1 md:grid-cols-2  items-center justify-center gap-6  px-2 bg-white">
            <div className=" flex flex-col justify-center items-center rounded-lg bg-slate-100 p-5">
              <img className="rounded-lg object-cover h-[500px] w-2/3 shadow-xl " src={`http://localhost:5000/${image}`} alt="" />
              <h1 className=" text-2xl bg-gray-50 py-2 mt-4 px-4 uppercase rounded-lg">{name} </h1>
            </div>
            <div className="p-3 ">
               <div className=" lg:w-4/5 shadow-lg px-7 py-10  rounded-lg bg-slate-700">
                <h1 className=" text-3xl p-2 mb-2 uppercase font-mono text-white text-center">Update Hospital or Camp Info</h1>
                <hr className=" mt-2 mb-5" />
               <div className="space-y-6 ">
                <input
                    onChange={(e) => setName(e.target.value)}
                    type="text"
                    className="block w-full p-2 text-gray-900 border border-gray-300 rounded-lg bg-gray-50 text-base focus:ring-blue-500 focus:border-blue-500"
                    value={name}
                  />
                  <input
                    onChange={(e) => setDescription(e.target.value)}
                    type="text"
                    className="block w-full p-2 text-gray-900 border border-gray-300 rounded-lg bg-gray-50 text-base focus:ring-blue-500 focus:border-blue-500"
                    value={description}
                  />
                  <input
                    onChange={(e) => setLocation(e.target.value)}
                    type="text"
                    className="block w-full p-2 text-gray-900 border border-gray-300 rounded-lg bg-gray-50 text-base focus:ring-blue-500 focus:border-blue-500"
                    value={location}
                  />
                  <input
                    onChange={(e) => setEmail(e.target.value)}
                    type="text"
                    className="block w-full p-2 text-gray-900 border border-gray-300 rounded-lg bg-gray-50 text-base focus:ring-blue-500 focus:border-blue-500"
                    value={email}
                  />
                  <input
                    onChange={(e) => setPhone(e.target.value)}
                    type="text"
                    className="block w-full p-2 text-gray-900 border border-gray-300 rounded-lg bg-gray-50 text-base focus:ring-blue-500 focus:border-blue-500"
                    value={phone}
                  />
                  <input
                    onChange={(e) => setImage(e.target.files[0])}
                    className="block w-full text-sm text-gray-900 border border-gray-300 rounded-lg cursor-pointer bg-gray-50 dark:text-gray-400 focus:outline-no"
                    id="file_input"
                    type="file"
                  />
                   <button className="text-white bg-blue-700 hover:bg-blue-800 focus:ring-4 focus:ring-blue-300 font-medium rounded-lg text-sm px-5 py-2.5 me-2 mb-2 w-full" 
                    onClick={handleUpdateCamp}>Save</button>
                    <button onClick={handleDelete} className="text-white bg-red-700 font-medium rounded-lg text-sm px-5 py-2.5 me-2 mb-2 w-full">
                      Delete
                    </button>
                </div>
               </div>
            </div>
          </div>
        </div>
      </div>
      
     
    </>
  );
};

export default UpdateCamp;
