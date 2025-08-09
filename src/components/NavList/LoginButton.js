import React, { useState, useEffect } from "react";
import { jwtDecode } from "jwt-decode";
import { Button, Row, Col, Card, CardBody, CardTitle } from "reactstrap";

const LoginButton = () => {
  const [user, setUser] = useState({ name: "", email: "" });

  useEffect(() => {
    const token = localStorage.getItem("usertoken");
    if (token) {
      try {
        const decoded = jwtDecode(token);
        setUser({ name: decoded.name, email: decoded.email });
      } catch (error) {
        console.error("Error decoding token:", error);
      }
    }
  }, []);

  const logout = () => {
    localStorage.removeItem("usertoken");
    setUser({ name: "", email: "" });
    window.location.href = "/"; // Redirect after logout
  };

  return (
    <div className="profileCard">
      <Card>
        <CardBody>
          <CardTitle>
            Welcome <span className="h3 userName">{user.name}</span>
          </CardTitle>
          <p>{user.email}</p>
          <hr />
          <Row>
            <Col>
              <Button className="profilebtn" href="/profile" outline color="danger">
                Profile
              </Button>
            </Col>
            <Col>
              <Button className="profilebtn" outline color="danger" onClick={logout}>
                LogOut
              </Button>
            </Col>
          </Row>
        </CardBody>
      </Card>
    </div>
  );
};

export default LoginButton;
