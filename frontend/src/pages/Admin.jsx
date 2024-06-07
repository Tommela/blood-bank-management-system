import React, { useEffect, useState } from "react";
import Dashboard from "../components/admin/Dashboard";
import Userlist from "../components/admin/Userlist";
import Camps from "../components/admin/Camps";
import Request from "../components/admin/Request";
import Donate from "../components/admin/Donate";
import Profile from "../components/admin/Profile";
import { useAdmin } from "../context/AdminContext";

const Admin = () => {
  const { logout } = useAdmin();
  const [bar, setBar] = useState(true);
  const [dash, setDash] = useState(true);
  const [userList, setUserList] = useState(false);
  const [request, setRequest] = useState(false);
  const [donate, setDonate] = useState(false);
  const [camp, setCamp] = useState(false);
  const [profile, setProfile] = useState(false);
  
  const handleDash = () => {
    setDash(true);
    setUserList(false);
    setDonate(false);
    setRequest(false);
    setCamp(false);
    setProfile(false);
    setBar(!bar);
  };
  const handleUserList = () => {
    setUserList(true);
    setDash(false);
    setDonate(false);
    setRequest(false);
    setCamp(false);
    setProfile(false);
    setBar(!bar);
  };
  const handleRequest = () => {
   setRequest(true);
   setDonate(false);
   setUserList(false);
   setDash(false);
   setCamp(false);
   setProfile(false);
   setBar(!bar);
 };
 const handleDonate = () => {
   setDonate(true);
   setRequest(false);
   setUserList(false);
   setDash(false);
   setCamp(false);
   setProfile(false);
   setBar(!bar);
 };
 const handleCamp = () => {
   setProfile(false);
   setCamp(true);
   setDonate(false);
   setRequest(false);
   setUserList(false);
   setDash(false);
   setBar(!bar);
 };
 const handleProfile = () => {
  setProfile(true);
  setCamp(false);
  setDonate(false);
  setRequest(false);
  setUserList(false);
  setDash(false);
  setBar(!bar);
 }
  const handleSidebar = () => {
    setBar(!bar);
  };
  const { currentAdmin } = useAdmin()
  return (

   <>
    { currentAdmin ? (
      <>
        <div className="">
          <aside
            id="default-sidebar"
            className={` fixed top-0 left-0 z-40 w-64 h-screen transition-transform ${
              bar ? "translate-x-0" : "-translate-x-full"
            } sm:translate-x-0 `}
          >
            <div className="h-full px-3 py-4 overflow-y-auto bg-gray-100 dark:bg-gray-800">
              <button onClick={handleSidebar} className=" sm:hidden">
                {" "}
                <i className="fa-solid fa-xmark"></i>{" "}
              </button>
              <div className=" text-center py-7">
                <div className=" ">
                  <h1 className=" text-xl font-bold">Admin Level Access</h1>
                </div>
                <hr className=" border border-black mt-2" />
              </div>
              <div className=" flex flex-col h-4/6 justify-between pt-10">
              <ul className="space-y-3 font-medium">
                  <li>
                    <button
                      onClick={handleDash}
                      className="flex items-center p-2 text-gray-900 rounded-lg dark:text-white hover:bg-gray-100 dark:hover:bg-gray-700 group"
                    >
                      <i className="fa-regular fa-rectangle-list"></i>
                      <span className="ms-3">Dashboard</span>
                    </button>
                  </li>
                  <li>
                    <button
                      onClick={handleUserList}
                      className="flex items-center p-2 text-gray-900 rounded-lg dark:text-white hover:bg-gray-100 dark:hover:bg-gray-700 group"
                    >
                      <i className="fa-solid fa-users"></i>
                      <span className="flex-1 ms-3 whitespace-nowrap">Users</span>
                    </button>
                  </li>
                  <li>
                    <button onClick={handleRequest} className="flex items-center p-2 text-gray-900 rounded-lg dark:text-white hover:bg-gray-100 dark:hover:bg-gray-700 group">
                      <i className="fa-regular fa-hand"></i>
                      <span className="flex-1 ms-3 whitespace-nowrap">Request</span>
                    </button>
                  </li>
                  <li>
                    <button onClick={handleDonate} className="flex items-center p-2 text-gray-900 rounded-lg dark:text-white hover:bg-gray-100 dark:hover:bg-gray-700 group">
                      <i className="fa-solid fa-hand-holding-medical"></i>
                      <span className="flex-1 ms-3 whitespace-nowrap">Donate</span>
                    </button>
                  </li>
                  <li>
                    <button onClick={handleCamp} className="flex items-center p-2 text-gray-900 rounded-lg dark:text-white hover:bg-gray-100 dark:hover:bg-gray-700 group">
                      <i className="fa-solid fa-campground"></i>
                      <span className="flex-1 ms-3 whitespace-nowrap">Camps</span>
                    </button>
                  </li>
              </ul>
              <ul className="space-y-3 font-medium ">
                  <li>
                    <button onClick={handleProfile} className="flex items-center p-2 text-gray-900 rounded-lg dark:text-white hover:bg-gray-100 dark:hover:bg-gray-700 group">
                      <i className="fa-solid fa-user"></i>
                      <span className="flex-1 ms-3 whitespace-nowrap">Profile</span>
                    </button>
                  </li>
                  <li>
                    <button onClick={logout} className="flex items-center p-2 text-gray-900 rounded-lg dark:text-white hover:bg-gray-100 dark:hover:bg-gray-700 group">
                      <i className="fa-solid fa-arrow-right-from-bracket"></i>
                      <span className="flex-1 ms-3 whitespace-nowrap">Logout</span>
                    </button>
                  </li>
              </ul>
              </div>
            </div>
          </aside>

          <div className=" sm:ml-64">
            <div className=" sm:hidden bg-slate-800 p-5">
              <button className=" sm:hidden" onClick={handleSidebar}>
                {" "}
                <i className="fa-solid fa-bars text-white"></i>{" "}
              </button>
            </div>
            <>
              {dash ? <Dashboard />: ""}
              {userList ? <Userlist /> : ""}
              {request ? <Request /> : ""}
              {donate ? <Donate /> : ""}
              {camp ? <Camps /> : ""}
              {profile ? <Profile /> : ""}
            </>
          </div>
        </div>
      </>
    ) : (
      <div className=" flex justify-center items-center min-h-screen">
        <div className=" text-lg uppercase">Oops, who are you?</div>
      </div>
    ) }
   </>
   
  );
};

export default Admin;
