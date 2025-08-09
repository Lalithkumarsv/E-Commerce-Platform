import React, { useEffect, useState } from "react";
import SignButton from "./SignButton";
import LoginButton from "./LoginButton";

const LogLogout = () => {
  const [token, setToken] = useState(null);

  useEffect(() => {
    setToken(localStorage.getItem("usertoken"));
  }, []);

  return token ? <LoginButton /> : <SignButton />;
};

export default LogLogout;
