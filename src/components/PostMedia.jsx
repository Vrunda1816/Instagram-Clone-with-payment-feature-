import React from 'react';

const PostMedia = ({ media }) => {
  return (
    <div className="card-body p-0">
      <img
        src={media.image}
        alt="Post media"
        className="img-fluid"
      />
    </div>
  );
};

export default PostMedia;
