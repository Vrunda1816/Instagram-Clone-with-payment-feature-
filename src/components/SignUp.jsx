import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { Container, Form, Button, Row, Col, FormGroup, FormControl, FormLabel, InputGroup, Alert, Spinner } from "react-bootstrap";
import "bootstrap/dist/css/bootstrap.min.css";

function SignUp() {
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [email, setEmail] = useState("");
    const [phone, setPhone] = useState("");
    const [gender, setGender] = useState("");
    const [profileImage, setProfileImage] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");
    const navigate = useNavigate();

    const handleSubmit = (e) => {
        e.preventDefault();
        setLoading(true);
        setError("");

        const formData = new FormData();
        formData.append("username", username);
        formData.append("password", password);
        formData.append("email", email);
        formData.append("phone", phone);
        formData.append("gender", gender);
        if (profileImage) {
            formData.append("profileImage", profileImage);
        }

        axios.post("http://localhost:9999/signup", formData)
            .then((response) => {
                console.log(response.data);
                navigate(`/user/${email}`);
            })
            .catch((error) => {
                setLoading(false);
                setError("There was an error signing up! Please try again.");
                console.error("Error:", error);
            });
    };

    const handleLoginRedirect = () => {
        navigate("/UserProfile"); // Redirect to the login page
    };

    return (
        <Container className="mt-5">
            <Row className="justify-content-center">
                <Col md={6} className="signup-box shadow-lg p-4 rounded bg-light">
                    <h2 className="text-center mb-4">Sign Up</h2>
                    {error && <Alert variant="danger">{error}</Alert>}
                    <Form onSubmit={handleSubmit}>
                        {/* Username Field */}
                        <FormGroup className="mb-3">
                            <FormLabel>Username</FormLabel>
                            <FormControl
                                type="text"
                                placeholder="Enter your username"
                                value={username}
                                onChange={(e) => setUsername(e.target.value)}
                                required
                                className="rounded-input"
                            />
                        </FormGroup>

                        {/* Password Field */}
                        <FormGroup className="mb-3">
                            <FormLabel>Password</FormLabel>
                            <FormControl
                                type="password"
                                placeholder="Enter your password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                required
                                className="rounded-input"
                            />
                        </FormGroup>

                        {/* Email Field */}
                        <FormGroup className="mb-3">
                            <FormLabel>Email</FormLabel>
                            <FormControl
                                type="email"
                                placeholder="Enter your email address"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                required
                                className="rounded-input"
                            />
                        </FormGroup>

                        {/* Phone Field */}
                        <FormGroup className="mb-3">
                            <FormLabel>Phone</FormLabel>
                            <FormControl
                                type="tel"
                                placeholder="Enter your phone number"
                                value={phone}
                                onChange={(e) => setPhone(e.target.value)}
                                required
                                className="rounded-input"
                            />
                        </FormGroup>

                        {/* Gender Field */}
                        <FormGroup className="mb-3">
                            <FormLabel>Gender</FormLabel>
                            <FormControl
                                as="select"
                                value={gender}
                                onChange={(e) => setGender(e.target.value)}
                                required
                                className="rounded-input"
                            >
                                <option value="">Select Gender</option>
                                <option value="male">Male</option>
                                <option value="female">Female</option>
                                <option value="other">Other</option>
                            </FormControl>
                        </FormGroup>

                        {/* Profile Image Field */}
                        <FormGroup className="mb-3">
                            <FormLabel>Profile Image</FormLabel>
                            <InputGroup>
                                <FormControl
                                    type="file"
                                    onChange={(e) => setProfileImage(e.target.files[0])}
                                    className="rounded-input"
                                />
                            </InputGroup>
                        </FormGroup>

                        {/* Submit Button */}
                        <Button
                            variant="primary"
                            type="submit"
                            className="w-100 mb-3"
                            disabled={loading}
                        >
                            {loading ? <Spinner animation="border" size="sm" /> : "Sign Up"}
                        </Button>
                    </Form>

                    {/* Login Button */}
                    <Button
                        variant="secondary"
                        className="w-100"
                        onClick={handleLoginRedirect}
                    >
                        Already have an account? Login
                    </Button>
                </Col>
            </Row>
        </Container>
    );
}

export default SignUp;
