// pages/Home.jsx

import Nav from "../component/Nav";
import Trends from "../component/Trends";
import Reasons from "../component/Reasons";
import Questions from "../component/Questions";
import Subscription from "../component/Subscription";
import Footer from "../component/Footer";

function Home() {
  return (
    <>
      <Nav />
      <Trends />
      <Reasons />
      <Questions />
      <Subscription />
      <Footer />
    </>
  );
}

export default Home;