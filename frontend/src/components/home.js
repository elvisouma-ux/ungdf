import React from "react";
import "../css/home.css";
// import Logo from "../assets/logo.png";
import { Login } from "./login";

export const Home = () => {
  const userData = JSON.parse(localStorage.getItem("JSUD"));

  // const navigate = useNavigate();

  if (!userData) {
    return <Login />;
  }

  // const logoutUser = () => {
  //     localStorage.clear();
  //     navigate("/login");
  //   };

  return (
    <div className="home">
      <div className="header">
        <h2>
          {/* <img src={Logo} alt="UNGDF Funding" /> */}
          UNGDF Funding
        </h2>
      </div>
      <div>Home datails</div>
    </div>
  );
};
