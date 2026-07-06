import React from 'react'
import { useNavigate } from 'react-router-dom'

function Stories({ stories }) {
  const navigate = useNavigate()

  const handleStoryClick = (index) => {
    navigate(`/story?index=${index}`)
  }

  return (
    <div className="story-scroll-container">
      {stories && stories.length > 0 ? (
        stories.map((story, index) => (
          <div 
            key={story.id} 
            className="story-item"
            onClick={() => handleStoryClick(index)}
          >
            {/* If viewed, border color changes from gradient to dark grey */}
            <div className={`gradient-border ${story.isViewed ? 'viewed' : ''}`}>
              <img 
                src={story.profilePic} 
                alt={story.username} 
                className="story-dp rounded-circle" 
              />
            </div>
            <small 
              className="text-truncate mt-1 text-center text-white-50" 
              style={{ width: '62px', fontSize: '0.72rem', display: 'block' }}
            >
              {story.username}
            </small>
          </div>
        ))
      ) : (
        <div className="text-muted small p-2">Loading stories...</div>
      )}
    </div>
  )
}

export default Stories