import FullNavbar from "../components/FullNavbar";
import Intro from "../components/home/Intro";
import Backgroud from "../components/home/Backgroud";
import Spiner from "../components/Spiner";
import { useUser } from "../context/UserContext";
import BloodRequest from "../components/home/BloodRequest";
import ContactUs from "../components/home/ContactUs";
import AboutUs from "../components/home/AboutUs";
import Places from "../components/home/Places";

const Home = () => {
  const {currentUser} = useUser()
  return (
    <>
      <FullNavbar />
      <Intro />
      <BloodRequest />
      <Backgroud />
      <Places />
      <ContactUs />
      <AboutUs />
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
