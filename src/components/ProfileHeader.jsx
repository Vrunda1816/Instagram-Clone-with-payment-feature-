import React from 'react';

const ProfileHeader = ({ user }) => {
  return (
    <div className="card mb-3">
      <div className="card-body">
        <img
          src={user.profilePic}
          alt={user.name}
          className="rounded-circle"
          width="80"
          height="80"
        />
        <h1>{user.name}</h1>
        <p>{user.bio}</p>
      </div>
    </div>
  );
};

export default ProfileHeader;
