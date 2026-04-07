import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { Navbar, Nav, Container, Image, Button } from "react-bootstrap";
import { FaInstagram } from "react-icons/fa";
import "bootstrap/dist/css/bootstrap.min.css";
import "./Navbar.css";

const NavbarComponent = ({ profileImage, onLogout }) => {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("userProfile");
    sessionStorage.clear();
    onLogout();
    navigate("/login");
  };

  return (
    <Navbar fixed="top" id="navbar-custom1" expand="lg" className="shadow-sm p-1">
      <Container>
        <Navbar.Brand as={Link} to="/home">
          <FaInstagram size={80} className="me-2" color="#e4405f" />
        </Navbar.Brand>
        <Navbar.Toggle aria-controls="basic-navbar-nav" />
        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="ms-auto">
            <Nav.Link as={Link} to="/signup">Sign Up</Nav.Link>
            <Nav.Link as={Link} to="/razorpaypayment">Razorpay Payment</Nav.Link>
            <Nav.Link as={Link} to="/uploadcomponent">Upload</Nav.Link>
          </Nav>
          <div className="ms-3 d-flex align-items-center">
            <Image
              src={profileImage || "https://via.placeholder.com/50"}
              roundedCircle
              width="40"
              height="40"
              alt="Profile"
            />
            <Button variant="link" onClick={handleLogout} className="ms-2 text-danger">
              Log Out
            </Button>
          </div>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
};

export default NavbarComponent;
