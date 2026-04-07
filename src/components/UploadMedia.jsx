import React, { useState } from 'react';
import axios from 'axios';

function UploadMedia() {
  const [file, setFile] = useState(null);
  const [name, setName] = useState('');

  const handleFileChange = (e) => {
    setFile(e.target.files[0]);
  };

  const handleNameChange = (e) => {
    setName(e.target.value);
  };

  const handleUpload = async (e) => {
    e.preventDefault();

    const formData = new FormData();
    formData.append('file', file);
    formData.append('name', name);

    try {
      await axios.post('http://localhost:8080/uploads', formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });
      alert('Upload successful');
    } catch (error) {
      console.error('Error during upload:', error);
      alert('Error during upload');
    }
  };

  return (
    <div>
      <h2>Upload Media</h2>
      <form onSubmit={handleUpload}>
        <input type="text" placeholder="Media Name" value={name} onChange={handleNameChange} required />
        <input type="file" onChange={handleFileChange} required />
        <button type="submit">Upload</button>
      </form>
    </div>
  );
}

export default UploadMedia;
