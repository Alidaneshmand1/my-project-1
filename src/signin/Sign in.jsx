import { useState } from "react";
import { useMutation } from "@tanstack/react-query";
import axios from "axios";
import { BrowserRouter, Routes, Route, Link, Router } from "react-router-dom";
function Signin() {
  const [Name, setName] = useState("");
  const [Email, setEmail] = useState("");
  const [Password, setPassword] = useState("");
  const [ConfirmPassword, setConfirmPassword] = useState("");
  const [error, seterror] = useState("");
 const registerMutation = useMutation({
  mutationFn: async (userData) => {
    const response = await axios.post(
      "http://localhost:3000/users/register",
      userData
    );

    return response.data;
  },

  onSuccess: (data) => {
    seterror(data.message);
  },

  onError: (error) => {
    seterror(error.response?.data?.message || "Registration failed");
  },
});
function handlebutton() {
  if (
    Name === "" ||
    Email === "" ||
    Password === "" ||
    ConfirmPassword === ""
  ) {
    seterror("Please fill all fields");
    return;
  }

  if (Password !== ConfirmPassword) {
    seterror("Passwords do not match");
    return;
  }

  seterror("");

  registerMutation.mutate({
    name: Name,
    email: Email,
    password: Password,
  });
}

  return (
    <div className="div-login">
      <div className="items-div">
        <div>
          <p className="textsignin">Name</p>
          <input
            className="input"
            type="text"
            value={Name}
            onChange={(e) => setName(e.target.value)}
          />
        </div>
        <div>
          <p className="textsignin">Email</p>
          <input
            className="input"
            type="text"
            placeholder="test@gmail.com"
            value={Email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>
        <div>
          <p className="textsignin">Password</p>
          <input
          type="password"
            className="input"
            value={Password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </div>
        <div>
          <p className="textsignin">confirm Password</p>
          <input
          type="password"
            value={ConfirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            className="input"
          />
        </div>
      </div>
      <button className="button-login" onClick={handlebutton}>
        Sign in
      </button>
      <p className="error-text">{error}</p>
      <div className="links-div">
        <Link className="all-link" to="/login">
          {" "}
          <p className="link-textlogin">Login</p>
        </Link>
      </div>
    </div>
  );
}
export default Signin;
