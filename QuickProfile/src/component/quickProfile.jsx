import React, { useEffect, useState } from "react";
import "./quickProfile.css";
import Pagination from "./pagination";
import {useNavigate} from 'react-router-dom';

export default function QuickProfile() {
  let [userData, setUserData] = useState([]);
  
  let [currentPage, setCurrentPage] = useState(1);
  let [inputValue, setInputValue] = useState("");

  let navigate = useNavigate();

   let filteredUser = userData.filter((user) => 
    user.name.toLowerCase().includes(inputValue.toLowerCase()))

  let usersPerPage = 3;

  let totalPages = Math.ceil(userData.length / usersPerPage);
  let startIndex = (currentPage - 1) * usersPerPage;
  let visibleUsersPerPage = filteredUser.slice(
    startIndex,
    startIndex + usersPerPage
  );

  async function fetchUserData() {
    let url = "https://jsonplaceholder.typicode.com/users";

    try {
      let res = await fetch(url);
      let data = await res.json();
      setUserData(data);
    } catch (error) {
      console.error(error, "error in fetching data");
    }
  }

  useEffect(() => {
    fetchUserData();
    // console.log(userData);
  }, []);

  useEffect(() => {
    console.log(userData);
  }, [userData]);

  let handleChange = (e) => {
    let val = e.target.value;
    setInputValue(val);
  };

  let handleSearch = () => {
    
  }
  

  return (
    <div className="container" style={{ width: "100%", height: "100vh" }}>
      <div
        className="inputBar"
        style={{ display: "flex", gap: "5px", justifyContent: "center" }}
      >
        <input
          type="text"
          placeholder="Search User"
          value={inputValue}
          onChange={handleChange}
          style={{ width: "250px", borderRadius: "5px", paddingLeft: "7px" }}
        />
        <button onClick={handleSearch} style={{ backgroundColor: "lightgray" }}>
          Search
        </button>
      </div>
      <div
        className="usersData"
        style={{
          width: "700px",
          height: "200px",
          marginTop: "20px",
          display: "flex",
          flexDirection: "column",
          gap: "7px",
        }}
      >
        {visibleUsersPerPage.map((user) => (
          <div
            key={user.id}
            className="individual"
            onClick={() => navigate(`/user/${user.id}`)}
          >
            <p>Name: {user.name}</p>
            <p>Email: {user.email}</p>
            <p>Phone: {user.phone}</p>
            {/* <hr style={{ borderColor: "black", width: "100%" }} /> */}
          </div>
        ))}
        <Pagination
          currentPage={currentPage}
          setCurrentPage={setCurrentPage}
          totalPages={totalPages}
        />
      </div>
    </div>
  );
}
