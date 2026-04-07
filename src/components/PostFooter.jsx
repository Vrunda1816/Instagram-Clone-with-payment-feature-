import React, { useState } from 'react';
import LikeButton from './LikeButton';
import CommentButton from './CommentButton';

const PostFooter = ({ post }) => {
  const [likes, setLikes] = useState(post.likes);
  const [comments, setComments] = useState(post.comments);

  return (
    <div className="card-footer d-flex justify-content-between">
      <LikeButton likes={likes} setLikes={setLikes} />
      <CommentButton comments={comments} setComments={setComments} />
    </div>
  );
};

export default PostFooter;
