import React, { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";
import {
  Card,
  Container,
  Row,
  Col,
  Form,
  Button,
  Alert,
  Spinner,
} from "react-bootstrap";

function UserProfile() {
  const [emailInput, setEmailInput] = useState("");
  const [user, setUser] = useState(null);
  const [error, setError] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();

  // Fetch user profile
  const fetchUserProfile = async (email) => {
    setIsLoading(true);
    setError(null);
    try {
      const response = await axios.get(
        `http://localhost:9999/users/${email}?name=${email}`
      );
      setUser(response.data);
      localStorage.setItem("userProfile", data.profileImage);
    } catch (err) {
      setError(err.response?.data?.message || "Failed to fetch user profile.");
    } finally {
      setIsLoading(false);
    }
  };

  // Handle email submit
  const handleEmailSubmit = (e) => {
    e.preventDefault();
    if (!emailInput || !/\S+@\S+\.\S+/.test(emailInput)) {
      setError("Please enter a valid email address.");
      return;
    }
    fetchUserProfile(emailInput);
  };

  // Save image locally
  const saveImageLocally = () => {
    if (user?.profileImage) {
      const link = document.createElement("a");
      link.href = `data:image/jpeg;base64,${user.profileImage}`;
      link.download = `${user.username || "profile_image"}.jpg`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    }
  };

  // Redirect to home on user fetch success
  useEffect(() => {
    if (user) navigate("/home");
  }, [user, navigate]);

  return (
    <Container className="mt-5 py-1">
      <Row className="justify-content-center">
        <Col md={8} lg={6} className="text-center">
          <Card className="shadow-lg p-4 rounded bg-light">
            <Form onSubmit={handleEmailSubmit}>
              <Form.Group className="mb-3">
                <Form.Label>Email Address</Form.Label>
                <Form.Control
                  type="email"
                  placeholder="Enter email"
                  value={emailInput}
                  onChange={(e) => setEmailInput(e.target.value)}
                  required
                />
              </Form.Group>
              <Button
                variant="primary"
                type="submit"
                className="w-100"
                disabled={isLoading}
              >
                {isLoading ? (
                  <Spinner animation="border" size="sm" />
                ) : (
                  "Fetch Profile"
                )}
              </Button>
            </Form>
          </Card>

          {error && (
            <Alert variant="danger" className="mt-3">
              {error}
            </Alert>
          )}

          {isLoading && (
            <div className="mt-3 text-center">
              <Spinner animation="border" variant="primary" />
            </div>
          )}

          {!isLoading && user && (
            <UserProfileDisplay
              user={user}
              saveImageLocally={saveImageLocally}
            />
          )}
        </Col>
      </Row>
    </Container>
  );
}

// UserProfileDisplay Component
const UserProfileDisplay = ({ user, saveImageLocally }) => (
  <div className="mt-3 ">
    <Card className="shadow-lg p-4 rounded bg-light">
      <div className="text-center">
        <img
          src={`data:image/jpeg;base64,${user.profileImage}`}
          alt="Profile"
          className="img-fluid rounded-circle"
          style={{ width: "150px", height: "150px" }}
        />
        <Button variant="success" className="mt-3" onClick={saveImageLocally}>
          Download Image
        </Button>
      </div>
      <div className="mt-3 text-center">
        <h5 className="card-title">Username: {user.username}</h5>
        <p className="card-text">Email: {user.email}</p>
        <p className="card-text">Phone: {user.phone}</p>
        <p className="card-text">Gender: {user.gender}</p>
      </div>
    </Card>
  </div>
);

export default UserProfile;
