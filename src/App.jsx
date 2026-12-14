import React from "react";
import Header from "./Components/Header";
import MyHero from "./Components/Hero";
import Course from "./Components/Course";
import Global from "./Components/Global";
import Facility from "./Components/Facility";
import Student from "./Components/Student";
import Meeting from "./Components/meeting";
import Contact from "./Components/Contact";
import Map from "./Components/Map";
import Message from "./Components/Message";
import Footer from "./Components/Footer";

const App = () => {
  return (
    <div>
      {/* <Header /> */}
      <MyHero />
      <Course />
      <Global />
      <Facility />
      <Student />
      <Meeting />
      <Contact />
      <Map />
      <Message />
      <Footer />
    </div>
  );
};

export default App;
