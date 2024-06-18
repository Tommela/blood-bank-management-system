import axios from "axios";
import { useEffect, useState } from "react";
import Spiner from "../Spiner";
import { Link, useNavigate } from "react-router-dom";
import { Modal } from "flowbite-react";
import { useUser } from "../../context/UserContext";
const Places = () => {
  const { currentUser } = useUser();
  const [openModal, setOpenModal] = useState(false);
  const [camps, setCamps] = useState([]);
  const [loading, setLoading] = useState(false);
  const [selected, setSelected] = useState(null);
  const [formBox, setFormBox] = useState(false);
  const [noti, setNoti] = useState(false)
  const navigate = useNavigate();

  const [bloodType, setBloodType] = useState("");
  const [type, setType] = useState("");
  const [comment, setCommet] = useState("");
  const handleFormBox = () => {
    setFormBox(!formBox);
  };

  const handleAppointment = (camp) => {
    setSelected(camp);
    setNoti(!noti)
    // setOpenModal(!openModal);
  };

  const handleUnlogin = (camp) => {
    setSelected(camp);
    setOpenModal(!openModal);
  }

  const handleAppointmentForm = () => {
    setNoti(!noti);
    setOpenModal(!openModal);
  }

  const handleSubmit = async () => {
    const data = {
      username: currentUser.name,
      userId: currentUser._id,
      hospitalId: selected._id,
      bloodType: bloodType,
      comment: comment,
      type: type,
      action: "pending",
    };
    setLoading(true);
    axios
      .post("http://localhost:5000/appointments", data)
      .then(() => {
        setLoading(false);
        setOpenModal(!openModal);
        window.location.reload(true);
      })
      .catch((e) => {
        console.log(e);
        setLoading(false);
      });
  };
  useEffect(() => {
    setLoading(true);
    const getAllCamp = async () => {
      await axios
        .get("http://localhost:5000/camps")
        .then((response) => {
          setCamps(response.data.data);
          setLoading(false);
        })
        .catch((e) => {
          console.log(e);
          setLoading(false);
        });
    };
    getAllCamp();
  }, []);

  return (
    <>
      <div id="Camp" className="px-12 lg:px-32 pt-5 mb-10">
        {loading ? (
          <Spiner />
        ) : (
          <div className="">
            <h1 className=" text-4xl uppercase font-thin text-red-700">Camp</h1>
            <hr className=" border border-red-950 mb-10" />
            <div className=" my-5 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
              {camps.map((camp) => (
                <>
                  <div className=" bg-slate-50 p-5 rounded-xl shadow-lg">
                    <div>
                      <img
                        className=" rounded-lg object-cover w-full h-72"
                        src={`http://localhost:5000/${camp?.imageUrl}`}
                        alt=""
                      />
                    </div>
                    <div className="">
                      <h2 className=" text-xl mt-3">{camp.name} </h2>
                      <div className="my-2">
                        <p className="text-sm">
                          {" "}
                          <span className=" font-bold uppercase">
                            Location
                          </span>{" "}
                          - {camp.location}
                        </p>
                        {currentUser ? (
                          <div
                            onClick={() => handleAppointment(camp)}
                            className=" cursor-pointer text-center text-sm py-2 px-7 bg-slate-900 text-white rounded-md mt-3"
                          >
                            Appointment
                          </div>
                        ) : (
                          <div
                            onClick={() => handleUnlogin(camp)}
                            className="cursor-pointer text-center text-sm py-2 px-7 bg-slate-900 text-white rounded-md mt-3"
                          >
                            Appointment
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                </>
              ))}
              {currentUser ? (
                <> 
                  <Modal
                    show={noti}
                    onClose={() => setNoti(!noti)}
                  >
                    <Modal.Header>Agreements</Modal.Header>
                    <Modal.Body>
                      <div className="space-y-6">
                      <h2 className="  font-bold">Description</h2>
                        <p >❤️ The donor has to agree with the privacy policy and the donor's policy. If you don't know the specifications or requirements, it will be rejected online and outside </p>
                        <p>❤️ You can read the policy and requirements for donors; you can check the <span className=" font-bold"> Policy Tab </span> 
                        or <a className=" font-bold" href="#Policy" onClick={() => setNoti(!noti)}>View Policy</a>. </p>
                      </div>
                    </Modal.Body>
                    <Modal.Footer>
                      <button
                        className=" bg-red-700 text-white py-2 px-5 rounded-md"
                        onClick={handleAppointmentForm }
                      >
                        Agree
                      </button>
                    </Modal.Footer>
                  </Modal>
                  <Modal
                    show={openModal}
                    onClose={() => setOpenModal(!openModal)}
                  >
                    <Modal.Header>Make Appointment</Modal.Header>
                    <Modal.Body>
                      <div className="space-y-6">
                        {selected ? (
                          <>
                            <div className=" py-6">
                              <h2 className="text-2xl mb-4">{selected.name}</h2>
                              <p>
                                <i className="fa-solid fa-location-dot"></i>{" "}
                                {selected.location}
                              </p>
                              <div className=" flex space-x-2 py-2">
                                <p>
                                  <i className="fa-solid fa-envelope"></i>{" "}
                                  {selected.email}{" "}
                                </p>
                                <p>
                                  <i className="fa-solid fa-phone"></i>{" "}
                                  {selected.phone}{" "}
                                </p>
                              </div>
                              <div className=" border-2 text-center rounded-lg pt-2 overflow-hidden">
                                <div
                                  onClick={handleFormBox}
                                  className={`text-lg ${
                                    formBox ? "rotate-180" : ""
                                  } transition-transform duration-500`}
                                >
                                  {" "}
                                  {formBox ? "" : "Here is a Form"}{" "}
                                  <i className="fa-solid fa-angle-down"></i>
                                </div>
                                {formBox ? (
                                  <div className={`py-4 bg-gray-100 px-5 `}>
                                    <label className=" text-left block mb-2 text-sm font-medium text-gray-900 dark:text-white">
                                      Enter the Appointment Form
                                    </label>
                                    <select
                                      className="bg-gray-50 border mb-3 border-gray-100 text-gray-700 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 "
                                      value={bloodType}
                                      onChange={(e) =>
                                        setBloodType(e.target.value)
                                      }
                                      required
                                    >
                                      <option selected value="null">
                                        Choose Blood Type
                                      </option>
                                      <option value="A+">A+</option>
                                      <option value="A-">A-</option>
                                      <option value="B+">B+</option>
                                      <option value="B-">B-</option>
                                      <option value="AB+">AB+</option>
                                      <option value="AB-">AB-</option>
                                      <option value="O+">O+</option>
                                      <option value="O-">O-</option>
                                    </select>
                                    <select
                                      value={type}
                                      onChange={(e) => setType(e.target.value)}
                                      required
                                      className=" mb-4 bg-gray-50 border border-gray-100 text-gray-700 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 "
                                    >
                                      <option selected value="null">
                                        Choose Donate or Request
                                      </option>
                                      <option value="donate">Donate</option>
                                      <option value="request">Request</option>
                                    </select>
                                    <textarea
                                      className="w-full bg-gray-50 text-gray-700 placeholder-gray-400 bg-transparent text-sm shadow-sm rounded-sm border border-gray-200 focus:outline-none pl-4 mb-7"
                                      placeholder="Message"
                                      rows="3"
                                      value={comment}
                                      onChange={(e) => setCommet(e.target.value)}
                                      required
                                    />
                                  </div>
                                ) : (
                                  ""
                                )}
                              </div>
                            </div>
                          </>
                        ) : (
                          ""
                        )}
                      </div>
                    </Modal.Body>
                    <Modal.Footer>
                      <button
                        className=" bg-red-700 text-white py-2 px-5 rounded-md"
                        onClick={handleSubmit}
                      >
                        Submit
                      </button>
                    </Modal.Footer>
                  </Modal>
                </>
                
              ) : (
                <Modal
                  show={openModal}
                  onClose={() => setOpenModal(!openModal)}
                >
                  <Modal.Header>Make Appointment</Modal.Header>
                  <Modal.Body>
                    <div className="space-y-6">You need to login</div>
                  </Modal.Body>
                  <Modal.Footer>
                    <button
                      className=" bg-red-700 text-white py-2 px-5 rounded-md"
                      onClick={() => setOpenModal(!openModal)}
                    >
                      OK
                    </button>
                  </Modal.Footer>
                </Modal>
              )}
            </div>
          </div>
        )}
      </div>
    </>
  );
};

export default Places;
