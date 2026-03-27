import React from "react";
import SearchCard from "../components/SearchCard";
import { useNavigate } from "react-router-dom";
function Home() {
  const navigateTo = useNavigate();
  return (
    <>
     <div className="justify-content-end text-end p-2 pt-4 pe-4">
          <button className="btn btn-primary" onClick={()=> navigateTo('/admin/bookings')}>
            <i class="fa-solid fa-user-tie"></i>
            Login as Admin
          </button>
        </div>

        <div className="justify-content-end text-end p-2 pt-4 pe-4">
          <button className="btn btn-primary" onClick={()=> navigateTo('/getMyBookings')}>
            <i class="fa-solid fa-user-tie"></i>
            My Bookings
          </button>
        </div>
      <div className="container d-flex flex-column justify-content-center align-items-center home-container">
       
        <h1 className="content fs-1 overflow-y-hidden">Find Your Bus Now</h1>
        <p className="outfit-font-lighter text-center ">
          Book bus tickets for your journey with ease and comfort
        </p>
        <div className="w-100">
          <SearchCard />
        </div>
      </div>
    </>
  );
}

export default Home;
