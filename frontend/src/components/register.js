import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
// import Logo from "../assets/logo.png";
import "../css/register.css";
import axios from "axios";

const ungdfAPI = "http://localhost:8000";

export const Register = () => {
  const [firstname, setFirstname] = useState("");
  const [lastname, setLastname] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [phone, setPhone] = useState("");
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  const processRegister = async (e) => {
    e.preventDefault();

    setLoading(true);

    try {
      const res = await axios.post(`${ungdfAPI}/api/user/register`, {
        firstname,
        lastname,
        email,
        password,
        phone,
      });

      if (res.data) {
        localStorage.setItem(
          "JSUD",
          JSON.stringify({
            SESSID: res.data.result._id,
            UTKN: res.data.tokenID,
          }),
        );
        navigate("/");
        alert("Created successfully!");
      } else {
        navigate("/register");
      }
    } catch (error) {
      console.log(error.message);
      navigate("/register");
    } finally {
      setLoading(false);
    }
  };
  return (
    <div className="registerwrapper">
      <form className="register" onSubmit={(e) => processRegister(e)}>
        {/* <img src={Logo} alt="UNGDF Funding" /> */}
        <span>UNGDF Funding</span>

        <input
          type="text"
          name="name"
          required
          placeholder="Enter firstname"
          onChange={(e) => setFirstname(e.target.value.replace(/\s/g, ""))}
        />

        <input
          type="text"
          name="name"
          required
          placeholder="Enter lastname"
          onChange={(e) => setLastname(e.target.value.replace(/\s/g, ""))}
        />

        <input
          type="tel"
          maxLength={10}
          name="phone"
          required
          placeholder="Enter phone, e.g (07|01) 12xxxxx78"
          onChange={(e) => setPhone(e.target.value.replace(/\s/g, ""))}
        />

        <input
          type="text"
          name="email"
          required
          placeholder="Enter email"
          onChange={(e) => setEmail(e.target.value.replace(/\s/g, ""))}
        />

        <input
          type="text"
          name="password"
          required
          placeholder="Enter password"
          onChange={(e) => setPassword(e.target.value)}
        />

        <button disabled={loading}>
          {loading ? "Processing..." : "Register"}
        </button>

        <div className="registerinfo">
          Already have an account?
          <Link to="/login" className="link">
            Login
          </Link>
        </div>
      </form>
    </div>
  );
};
