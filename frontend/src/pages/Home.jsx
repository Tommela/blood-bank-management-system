import React from "react";
import FullNavbar from "../components/FullNavbar";
import Intro from "../components/home/Intro";
import Backgroud from "../components/home/Backgroud";
import Spiner from "../components/Spiner";

const Home = () => {
  return (
    <>
      <FullNavbar />
      <Intro />
      <Backgroud />
      <Spiner />
    </>
  );
};

export default Home;
