import FullNavbar from "../components/FullNavbar";
import Intro from "../components/home/Intro";
import Backgroud from "../components/home/Backgroud";
import Spiner from "../components/Spiner";
import { useUser } from "../context/UserContext";

const Home = () => {
  const {currentUser} = useUser()
  return (
    <>
      <FullNavbar />
      <Intro />
      <Backgroud />
      {currentUser ? (
        <p>Name: {currentUser.password}</p>
      ) : ""}
    
      <Spiner />
    </>
  );
};

export default Home;
