import React, { useState } from 'react'

function Post({ posts, onLike, onComment, onBookmark, onOpenPostDetails }) {
  // Local states for text inputs and double-tap heart pop-ups
  const [commentInputs, setCommentInputs] = useState({})
  const [doubleTappedPostId, setDoubleTappedPostId] = useState(null)

  const handleInputChange = (postId, value) => {
    setCommentInputs({
      ...commentInputs,
      [postId]: value
    })
  }

  const handleCommentSubmit = (e, postId) => {
    e.preventDefault()
    const commentText = commentInputs[postId] || ''
    if (!commentText.trim()) return

    onComment(postId, commentText)
    handleInputChange(postId, '') // Clear input
  }

  const handleImageDoubleTap = (postId, isLiked) => {
    // Show heart pop-up animation
    setDoubleTappedPostId(postId)
    setTimeout(() => {
      setDoubleTappedPostId(null)
    }, 800)

    // Like the post if it is not already liked
    if (!isLiked) {
      onLike(postId)
    }
  }

  return (
    <div className="w-100">
      {posts && posts.length > 0 ? (
        posts.map((post) => {
          const commentsToRender = post.commentsList || []
          const visibleComments = commentsToRender.slice(0, 2)

          // Highly realistic Instagram "Liked by" formatting
          const mockUser = post.id % 2 === 0 ? 'emma_watson' : 'alex_smith'
          const totalOtherLikes = Math.max(0, post.likes - 1)
          
          return (
            <div className="post-card border-secondary text-white" key={post.id}>
              {/* Post Header */}
              <div className="post-header justify-content-between">
                <div className="d-flex align-items-center">
                  <div className="dp-container me-2">
                    <img 
                      src={post.profilePic} 
                      alt={post.username} 
                      className="w-100 h-100" 
                      style={{ objectFit: 'cover' }}
                    />
                  </div>
                  <div>
                    <h6 className="mb-0 fw-semibold text-white">{post.username}</h6>
                    {post.location && <small className="text-muted" style={{ fontSize: '0.72rem' }}>{post.location}</small>}
                  </div>
                </div>
                <i className="bi bi-three-dots cursor-pointer"></i>
              </div>

              {/* Post Image Container with double-tap support */}
              <div 
                className="post-img-container"
                onDoubleClick={() => handleImageDoubleTap(post.id, post.isLiked)}
              >
                {/* Scaling animated heart overlay */}
                <i className={`bi bi-heart-fill heart-overlay ${doubleTappedPostId === post.id ? 'animate' : ''}`}></i>
                <img 
                  className="post-image" 
                  src={post.image} 
                  alt="Post content" 
                />
              </div>

              {/* Post Action Buttons */}
              <div className="post-actions d-flex justify-content-between align-items-center py-2 px-3">
                <div className="d-flex gap-3">
                  <i 
                    className={`bi cursor-pointer ${post.isLiked ? 'bi-heart-fill liked' : 'bi-heart'}`}
                    onClick={() => onLike(post.id)}
                  ></i>
                  <i 
                    className="bi bi-chat cursor-pointer"
                    onClick={() => onOpenPostDetails(post)}
                  ></i>
                  <i className="bi bi-send cursor-pointer"></i>
                </div>
                <i 
                  className={`bi cursor-pointer ${post.isBookmarked ? 'bi-bookmark-fill text-white' : 'bi-bookmark'}`}
                  onClick={() => onBookmark(post.id)}
                ></i>
              </div>

              {/* Likes and Captions */}
              <div className="px-3 pb-1">
                {/* Real liked by format */}
                <p className="mb-1 text-white" style={{ fontSize: '0.9rem' }}>
                  <img src="https://i.pravatar.cc/150?img=5" alt="user" className="rounded-circle me-1" style={{ width: '18px', height: '18px', objectFit: 'cover' }} />
                  Liked by <strong className="text-white">{post.isLiked ? 'you' : mockUser}</strong> and <strong className="text-white">{totalOtherLikes.toLocaleString()} others</strong>
                </p>

                <p className="mb-1 text-white" style={{ fontSize: '0.9rem', lineHeight: '1.4' }}>
                  <strong className="me-2 text-white">{post.username}</strong>
                  {post.caption}
                </p>

                {/* Show toggle view for additional comments or open global detail modal */}
                {commentsToRender.length > 2 && (
                  <div 
                    className="text-muted cursor-pointer my-1" 
                    style={{ fontSize: '0.85rem' }}
                    onClick={() => onOpenPostDetails(post)}
                  >
                    View all {commentsToRender.length} comments
                  </div>
                )}

                {/* Comments List */}
                <div className="mt-1">
                  {visibleComments.map((comment, index) => (
                    <p className="mb-1 text-white" style={{ fontSize: '0.85rem' }} key={index}>
                      <strong className="me-2 text-white">{comment.username}</strong>
                      {comment.text}
                    </p>
                  ))}
                </div>

                <div className="text-muted mt-2" style={{ fontSize: '0.7rem', textTransform: 'uppercase' }}>
                  {post.timestamp || '2 HOURS AGO'}
                </div>
              </div>

              {/* Inline Comment Input Box with Smiley icon */}
              <form 
                className="comment-input-area border-secondary mt-2"
                onSubmit={(e) => handleCommentSubmit(e, post.id)}
              >
                <i className="bi bi-emoji-smile text-muted me-2 cursor-pointer fs-5"></i>
                <input
                  type="text"
                  className="comment-input text-white"
                  placeholder="Add a comment..."
                  value={commentInputs[post.id] || ''}
                  onChange={(e) => handleInputChange(post.id, e.target.value)}
                />
                <button type="submit" className="comment-btn">Post</button>
              </form>
            </div>
          )
        })
      ) : (
        <div className="text-center text-muted py-5">
          <i className="bi bi-images fs-1 mb-2"></i>
          <h5>No posts available</h5>
        </div>
      )}
    </div>
  )
}

export default Post