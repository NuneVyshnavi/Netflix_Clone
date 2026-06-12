// import React from 'react'
// import Nav from "./component/Nav"
// import Trends from "./component/Trends"
// import Reasons from './component/Reasons'
// import Questions from './component/Questions'
// import Subscription from './component/Subscription'
// import Footer from './component/Footer'

// const App = () => {
//   return (
//     <div className='bg-black px-30 text-white'>
//       <Nav/>
//       <Trends/>
//       <Reasons/>
//       <Questions/>
//       <Subscription/>
//       <Footer/>
//     </div>
//   )
// }

// export default App
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import Login from "./pages/Login";
import GetStarted from "./pages/GetStarted";
import MovieDetails from "./pages/MovieDetails";
import Signup from "./pages/Signup";
import NotFound from "./pages/NotFound";
import Browse from "./pages/Browse";
import MyList from "./pages/MyList";
import Payment from "./pages/Payment";
import ProtectedRoute from "./routes/ProtectedRoute";

function App() {
  return (
    <BrowserRouter>
      <Routes>

        <Route path="/" element={<Home />} />

        <Route path="/login" element={<Login />} />
        <Route path="/payment" element={<Payment />} />
        <Route path="/get-started" element={<GetStarted />} />
        <Route path="/signup" element={<Signup />} />

        <Route path="*" element={<NotFound />} />
        <Route
  path="/browse"
  element={
    <ProtectedRoute>
      <Browse />
    </ProtectedRoute>
  }
/>

<Route
  path="/mylist"
  element={
    <ProtectedRoute>
      <MyList />
    </ProtectedRoute>
  }
/>

<Route
  path="/movie/:id"
  element={
    <ProtectedRoute>
      <MovieDetails />
    </ProtectedRoute>
  }
/>
        


      </Routes>
    </BrowserRouter>
  );
}

export default App;