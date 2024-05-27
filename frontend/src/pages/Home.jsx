import FullNavbar from "../components/FullNavbar";
import Intro from "../components/home/Intro";
import Backgroud from "../components/home/Backgroud";
import Spiner from "../components/Spiner";
import { useUser } from "../context/UserContext";
import BloodRequest from "../components/home/BloodRequest";

const Home = () => {
  const {currentUser} = useUser()
  return (
    <>
      <FullNavbar />
      <Intro />
      <BloodRequest />
      <Backgroud />
      {currentUser ? (
        <>
          <p>Name: {currentUser.password}</p> 
          {currentUser.imageUrl ? (
           <img src={`http://localhost:5000/${currentUser?.imageUrl}`} alt="" />
          ) : ""}
       
        </>
      ) : ""}
    
      <Spiner />
    </>
  );
};

export default Home;
