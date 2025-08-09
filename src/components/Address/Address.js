import React from "react";
import { jwtDecode } from "jwt-decode";
import PropTypes from "prop-types";

const Address = ({ token }) => {
  let decodedToken;

  try {
    decodedToken = token ? jwtDecode(token) : null;
  } catch (error) {
    console.error("Error decoding token:", error);
    decodedToken = { error: "Invalid token" };
  }

  return (
    <div>
      <h1>Decoded Token</h1>
      {decodedToken ? (
        <pre>{JSON.stringify(decodedToken, null, 2)}</pre>
      ) : (
        <p>No token provided</p>
      )}
    </div>
  );
};

Address.propTypes = {
  token: PropTypes.string,
};

export default Address;
