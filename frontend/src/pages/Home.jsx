import FullNavbar from "../components/FullNavbar";
import Intro from "../components/home/Intro";
import Backgroud from "../components/home/Backgroud";
// import { useUser } from "../context/UserContext";
import BloodRequest from "../components/home/BloodRequest";
import ContactUs from "../components/home/ContactUs";
import AboutUs from "../components/home/AboutUs";
import Places from "../components/home/Places";
import PolicyPage from "../components/home/PolicyPage";

const Home = () => {
  // const {currentUser} = useUser()
  return (
    <>
      <FullNavbar />
      <Intro />
      <BloodRequest />
      <Backgroud />
      <Places />
      <ContactUs />
      <AboutUs />
      <PolicyPage />
    </>
  );
};

export default Home;
