import React from 'react'

function Explore({ posts, onOpenPostDetails }) {
  // Use posts from suggestions or feed to generate a grid of photos
  // If we don't have enough posts, duplicate them to create a rich look
  const explorePosts = [...posts, ...posts].map((post, index) => ({
    ...post,
    id: `${post.id}-explore-${index}` // ensure unique key
  }))

  return (
    <div className="explore-container">
      {explorePosts.length > 0 ? (
        <div className="explore-grid">
          {explorePosts.map((post) => (
            <div 
              key={post.id} 
              className="explore-item rounded-3"
              onClick={() => onOpenPostDetails(post)}
            >
              <img 
                src={post.image} 
                alt={post.caption} 
                loading="lazy"
              />
              <div className="explore-overlay">
                <div className="d-flex gap-4 fs-5">
                  <span>
                    <i className="bi bi-heart-fill me-1"></i> {post.likes}
                  </span>
                  <span>
                    <i className="bi bi-chat-fill me-1"></i> {post.commentsList ? post.commentsList.length : post.comments}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="text-center py-5 text-muted">
          <i className="bi bi-compass fs-1 mb-2"></i>
          <h4>Loading Explore feed...</h4>
        </div>
      )}
    </div>
  )
}

export default Explore
