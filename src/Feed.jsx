import React from 'react'
import Stories from './Stories'
import Post from './Post'

function Feed({ posts, stories, onLike, onComment, onBookmark, onOpenPostDetails }) {
  return (
    <div className="feed-container">
      {/* Stories Scroll bar */}
      <div className="mb-4 p-2 bg-black border border-secondary rounded-3">
        <Stories stories={stories} />
      </div>
      
      {/* Posts list */}
      <div>
        <Post 
          posts={posts} 
          onLike={onLike}
          onComment={onComment}
          onBookmark={onBookmark}
          onOpenPostDetails={onOpenPostDetails}
        />
      </div>
    </div>
  )
}

export default Feed