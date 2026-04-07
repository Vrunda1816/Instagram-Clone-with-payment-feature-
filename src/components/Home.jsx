import React, { useEffect, useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min";
import axios from "axios";
import "./Home.css";
import "@fortawesome/fontawesome-free/css/all.min.css"; // FontAwesome for icons

function Home() {
  const [uploads, setUploads] = useState([]);
  const [users, setUsers] = useState({});
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);
  const [commentData, setCommentData] = useState({});

  useEffect(() => {
    const fetchUploads = async () => {
      try {
        const response = await axios.get("http://localhost:9999/getuploads");
        if (response.data && Array.isArray(response.data)) {
          setUploads(response.data);
        } else {
          setError("Invalid uploads data format.");
        }
      } catch (error) {
        console.error("Error fetching uploads:", error);
        setError("Failed to load uploads.");
      } finally {
        setLoading(false);
      }
    };

    const fetchUsers = async () => {
      try {
        const response = await axios.get("http://localhost:9999/allinstauser");
        if (response.data && Array.isArray(response.data)) {
          const usersData = {};
          response.data.forEach((user) => {
            usersData[user.id] = {
              username: user.username,
              profileImage: user.profileImage ? `data:image/jpeg;base64,${user.profileImage}` : null,
            };
          });
          setUsers(usersData);
        } else {
          setError("Invalid users data format.");
        }
      } catch (error) {
        console.error("Error fetching users:", error);
        setError("Failed to load users.");
      }
    };

    fetchUploads();
    fetchUsers();
  }, []);

  // Handle Like
  const handleLike = (id) => {
    setUploads((prevUploads) =>
      prevUploads.map((upload) =>
        upload.id === id && !(upload.likes || []).includes("currentUser")
          ? { ...upload, likes: [...(upload.likes || []), "currentUser"], isLiked: true }
          : upload
      )
    );
  };

  // Handle Unlike
  const handleUnlike = (id) => {
    setUploads((prevUploads) =>
      prevUploads.map((upload) =>
        upload.id === id
          ? { ...upload, likes: (upload.likes || []).filter((user) => user !== "currentUser"), isLiked: false }
          : upload
      )
    );
  };

  // Handle Comment Submit
  const handleCommentSubmit = (id) => {
    if (commentData[id]?.trim()) {
      setUploads((prevUploads) =>
        prevUploads.map((upload) =>
          upload.id === id
            ? {
                ...upload,
                comments: [...(upload.comments || []), { username: "currentUser", text: commentData[id] }],
              }
            : upload
        )
      );
      setCommentData({ ...commentData, [id]: "" });
    }
  };

  return (
    <div className="container mt-5">
      <h2 className="text-center">Media Uploads</h2>

      {loading && <p className="text-center text-info">Loading uploads...</p>}
      {error && <p className="text-danger">{error}</p>}

      {!loading && uploads.length === 0 && <p className="text-center">No uploads available</p>}

      {/* Media Section */}
      {uploads.length > 0 && (
        <div className="d-flex flex-column">
          {uploads.map((upload) => (
            <div key={upload.id} className="mb-4">
              <div className="card shadow-sm">
                <div className="card-body">
                  {/* User Info */}
                  <div className="d-flex align-items-center mb-3">
  <img
    src={users[0]?.profileImage || "https://placehold.co/40x40"}
    alt="User Profile"
    className="rounded-circle me-2"
    style={{ width: "40px", height: "40px", objectFit: "cover" }}
  />
  <span className="fw-bold">
    {users[0]?.username || "Unknown User"}
  </span>
</div>


                  {/* Upload Title */}
                  <h5 className="card-title">{upload.name}</h5>

                  {/* Media Display */}
                  {upload.videoData ? (
                    <video className="mt-3 w-100" controls>
                      <source src={`data:video/mp4;base64,${upload.videoData}`} type="video/mp4" />
                      Your browser does not support the video tag.
                    </video>
                  ) : (
                    <img src={`data:image/png;base64,${upload.imageData}`} alt="Uploaded Photo" className="w-100 rounded" />
                  )}

                  {/* Like, Unlike, and Share Section */}
                  <div className="mt-3 d-flex align-items-center">
                    <button
                      className={`btn me-2 ${upload.isLiked ? "btn-secondary" : "btn-success"}`}
                      onClick={() => handleLike(upload.id)}
                    >
                      <i className="fas fa-thumbs-up"></i> Like ({(upload.likes || []).length})
                    </button>

                    <button className="btn btn-danger me-2" onClick={() => handleUnlike(upload.id)}>
                      <i className="fas fa-thumbs-down"></i> Unlike
                    </button>

                    <div className="dropdown">
                      <button
                        className="btn btn-info dropdown-toggle"
                        type="button"
                        id="dropdownMenuButton"
                        data-bs-toggle="dropdown"
                        aria-expanded="false"
                      >
                        <i className="fas fa-share"></i> Share
                      </button>
                      <ul className="dropdown-menu" aria-labelledby="dropdownMenuButton">
                        <li>
                          <a className="dropdown-item" href={`https://wa.me/?text=Check%20this%20out:%20http://localhost:9999/uploads/${upload.id}`} target="_blank" rel="noopener noreferrer">
                            <i className="fab fa-whatsapp text-success"></i> WhatsApp
                          </a>
                        </li>
                        <li>
                          <a className="dropdown-item" href={`https://www.facebook.com/sharer/sharer.php?u=http://localhost:9999/uploads/${upload.id}`} target="_blank" rel="noopener noreferrer">
                            <i className="fab fa-facebook text-primary"></i> Facebook
                          </a>
                        </li>
                        <li>
                          <button
                            className="dropdown-item"
                            onClick={() => navigator.clipboard.writeText(`http://localhost:9999/uploads/${upload.id}`)}
                          >
                            <i className="fab fa-instagram text-danger"></i> Copy Link for Instagram
                          </button>
                        </li>
                      </ul>
                    </div>
                  </div>

                  {/* Comments Section */}
                  <div className="mt-3">
                    <h6>Comments</h6>
                    <input
                      type="text"
                      placeholder="Add a comment..."
                      value={commentData[upload.id] || ""}
                      onChange={(e) => setCommentData({ ...commentData, [upload.id]: e.target.value })}
                      className="form-control"
                    />
                    <button className="btn btn-primary mt-2" onClick={() => handleCommentSubmit(upload.id)}>
                      Submit Comment
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default Home;
