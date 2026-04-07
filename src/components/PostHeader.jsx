import React from 'react';

const PostHeader = ({ user }) => {
  return (
    <div className="card-header d-flex align-items-center">
      <img
        src={user.profilePic}
        alt={user.name}
        className="rounded-circle"
        width="40"
        height="40"
      />
      <span className="ml-2">{user.name}</span>
    </div>
  );
};

export default PostHeader;
