import React, { useState } from 'react';
import axios from 'axios';
import { Button, Form, Spinner, Alert } from 'react-bootstrap';

const UploadComponent = () => {
  const [imageFile, setImageFile] = useState(null);
  const [videoFile, setVideoFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState('');

  // Handle file input changes
  const handleImageChange = (e) => {
    setImageFile(e.target.files[0]);
  };

  const handleVideoChange = (e) => {
    setVideoFile(e.target.files[0]);
  };

  // Handle form submission
  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setSuccess(false);
    setError('');

    const formData = new FormData();
    if (imageFile) {
      formData.append('imageData', imageFile); // Changed to 'imageData' to match backend
    }
    if (videoFile) {
      formData.append('videoFile', videoFile); // Append the video file
    }

    try {
      const response = await axios.post('http://localhost:9999/uploads', formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });
      console.log('Upload Successful:', response.data);
      setSuccess(true);
      setImageFile(null);
      setVideoFile(null);
    } catch (err) {
      console.error('Error uploading:', err);
      setError(err.response?.data?.message || 'Failed to upload. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container mt-5">
      <h2>Upload Media</h2>
      <Form onSubmit={handleSubmit}>
        {/* Image File Input */}
        <Form.Group className="mb-3">
          <Form.Label>Image File</Form.Label>
          <Form.Control type="file" accept="image/*" onChange={handleImageChange} required />
        </Form.Group>

        {/* Video File Input */}
        <Form.Group className="mb-3">
          <Form.Label>Video File (optional)</Form.Label>
          <Form.Control type="file" accept="video/*" onChange={handleVideoChange} />
        </Form.Group>

        {/* Submit Button */}
        <Button type="submit" variant="primary" disabled={loading}>
          {loading ? <Spinner animation="border" size="sm" /> : 'Upload'}
        </Button>
      </Form>

      {/* Success Alert */}
      {success && <Alert variant="success" className="mt-3">Upload Successful!</Alert>}

      {/* Error Alert */}
      {error && <Alert variant="danger" className="mt-3">{error}</Alert>}
    </div>
  );
};

export default UploadComponent;
