import React, { useEffect, useState } from "react";
import { Navigate, useNavigate, useParams } from "react-router-dom";
import './userIdPage.css';

export default function UserIdPage() {
  let [profileData, setProfileData] = useState([]);

  let { id } = useParams();

  let navigate = useNavigate();

  async function fetchProfile() {
    let url = `https://jsonplaceholder.typicode.com/users/${id}`;

    try {
      let res = await fetch(url);
      let data = await res.json();
      setProfileData(data);
    } catch (error) {
      console.error(error, "error in fetching data");
    }
  }

  useEffect(() => {
    fetchProfile();
  }, [id]);

  let handleBack = () => {
    navigate("/");
  };

  return (
    <div className="userIdContainer">
      <div className="profile">
        {!profileData.id ? (
          <div>
            <p>...Loading</p>
          </div>
        ) : (
          <div>
            <p>Name: {profileData.name}</p>
            <p>Username: {profileData.username}</p>
            <p>Email: {profileData.email}</p>
            <p>Phone: {profileData.phone}</p>
            <p>City: {profileData.address?.city}</p>
            <p>
              Address: {profileData.address?.street},{" "}
              {profileData.address?.suite}, {profileData.address?.zipcode}
            </p>
            <p>Company name: {profileData.company?.name}</p>
          </div>
        )}
      </div>
      <button
        onClick={handleBack}
        style={{ marginTop: "10px", backgroundColor: "lightgray" }}
      >
        Back to Homepage
      </button>
    </div>
  );
}
