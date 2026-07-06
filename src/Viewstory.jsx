import React, { useState, useEffect, useRef, useCallback } from 'react'
import { useSearchParams, useNavigate } from 'react-router-dom'
import db from '../db/db.json'

function Viewstory() {
  const [searchParams] = useSearchParams()
  const navigate = useNavigate()
  const activeIndex = parseInt(searchParams.get('index') || '0', 10)
  const stories = db.story || []

  // Ensure index is within boundaries
  const currentIndex = Math.max(0, Math.min(activeIndex, stories.length - 1))
  const currentStory = stories[currentIndex]

  const [progress, setProgress] = useState(0)
  const [replyText, setReplyText] = useState('')
  const [toastMessage, setToastMessage] = useState('')
  
  const timerRef = useRef(null)

  const handlePrevStory = useCallback(() => {
    if (currentIndex > 0) {
      navigate(`/story?index=${currentIndex - 1}`)
    } else {
      navigate('/')
    }
  }, [currentIndex, navigate])

  const handleNextStory = useCallback(() => {
    if (currentIndex < stories.length - 1) {
      navigate(`/story?index=${currentIndex + 1}`)
    } else {
      navigate('/')
    }
  }, [currentIndex, stories.length, navigate])

  // Reset progress and start timer whenever the index changes
  useEffect(() => {
    setProgress(0)
    
    if (timerRef.current) {
      clearInterval(timerRef.current)
    }

    const duration = 5000 // 5 seconds per story
    const step = 50 // increment every 50ms
    const increment = (step / duration) * 100

    timerRef.current = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(timerRef.current)
          handleNextStory()
          return 100
        }
        return prev + increment
      })
    }, step)

    return () => {
      if (timerRef.current) {
        clearInterval(timerRef.current)
      }
    }
  }, [currentIndex, handleNextStory])

  const handleClose = () => {
    navigate('/')
  }

  const handleSendReply = (e) => {
    e.preventDefault()
    if (!replyText.trim()) return

    setToastMessage(`Reply sent to ${currentStory.username}!`)
    setReplyText('')
    
    // Auto-clear toast after 2 seconds
    setTimeout(() => {
      setToastMessage('')
    }, 2000)
  }

  if (!currentStory) {
    return (
      <div className="vh-100 bg-black d-flex justify-content-center align-items-center text-white">
        <div className="text-center">
          <p>No story data found.</p>
          <button className="btn btn-primary" onClick={handleClose}>Back to Home</button>
        </div>
      </div>
    )
  }

  return (
    <div className="vh-100 bg-black position-relative overflow-hidden d-flex justify-content-center align-items-center">
      {/* Blurry Backdrop from the story image itself */}
      <div 
        className="position-absolute top-0 start-0 end-0 bottom-0" 
        style={{
          backgroundImage: `url(${currentStory.storyImage})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          filter: 'blur(30px) brightness(0.3)',
          transform: 'scale(1.1)',
          zIndex: 1
        }}
      />

      {/* Main Story Container */}
      <div 
        className="position-relative d-flex flex-column bg-dark border border-secondary rounded-4 overflow-hidden" 
        style={{
          width: '420px',
          height: '90vh',
          maxHeight: '780px',
          zIndex: 2,
          boxShadow: '0 20px 50px rgba(0,0,0,0.8)'
        }}
      >
        {/* Top Controls Overlay */}
        <div className="position-absolute top-0 start-0 end-0 p-3 bg-gradient" style={{ background: 'linear-gradient(to bottom, rgba(0,0,0,0.8), transparent)', zIndex: 10 }}>
          {/* Progress Indicators Bar */}
          <div className="d-flex gap-1 mb-3">
            {stories.map((story, idx) => {
              let fillWidth = '0%'
              if (idx < currentIndex) fillWidth = '100%'
              else if (idx === currentIndex) fillWidth = `${progress}%`

              return (
                <div key={story.id} className="flex-grow-1 bg-secondary rounded" style={{ height: '3px', backgroundColor: 'rgba(255,255,255,0.2)' }}>
                  <div 
                    className="bg-white rounded h-100" 
                    style={{ 
                      width: fillWidth,
                      transition: idx === currentIndex ? 'none' : 'width 0.1s linear'
                    }}
                  />
                </div>
              )
            })}
          </div>

          {/* User Profile Header */}
          <div className="d-flex align-items-center justify-content-between text-white">
            <div className="d-flex align-items-center">
              <img 
                src={currentStory.profilePic} 
                alt={currentStory.username} 
                className="rounded-circle me-2" 
                style={{ width: '32px', height: '32px', border: '1px solid #fff', objectFit: 'cover' }}
              />
              <div>
                <strong className="text-white" style={{ fontSize: '0.9rem' }}>{currentStory.username}</strong>
                <span className="text-white-50 ms-2" style={{ fontSize: '0.75rem' }}>5h ago</span>
              </div>
            </div>
            <button 
              className="btn btn-link text-white p-0 border-0 fs-4 text-decoration-none" 
              onClick={handleClose}
              style={{ lineHeight: 0 }}
            >
              &times;
            </button>
          </div>
        </div>

        {/* Next & Previous Clickable Zones */}
        <div 
          className="position-absolute start-0 top-0 bottom-0" 
          style={{ width: '25%', zIndex: 5, cursor: 'w-resize' }}
          onClick={handlePrevStory}
        />
        <div 
          className="position-absolute end-0 top-0 bottom-0" 
          style={{ width: '25%', zIndex: 5, cursor: 'e-resize' }}
          onClick={handleNextStory}
        />

        {/* Active Story Image */}
        <div className="flex-grow-1 w-100 bg-black d-flex align-items-center justify-content-center">
          <img 
            src={currentStory.storyImage} 
            alt="Story context" 
            className="w-100 h-100"
            style={{ objectFit: 'cover' }}
          />
        </div>

        {/* Bottom Interactive Area */}
        <div className="p-3 bg-gradient mt-auto" style={{ background: 'linear-gradient(to top, rgba(0,0,0,0.8), transparent)', zIndex: 10 }}>
          <form onSubmit={handleSendReply} className="d-flex align-items-center gap-2">
            <input 
              type="text" 
              className="form-control rounded-pill bg-transparent border-secondary text-white placeholder-light"
              style={{ 
                border: '1px solid rgba(255,255,255,0.4)',
                backgroundColor: 'rgba(255,255,255,0.1) !important'
              }}
              placeholder={`Reply to ${currentStory.username}...`}
              value={replyText}
              onChange={(e) => setReplyText(e.target.value)}
            />
            <button type="submit" className="btn btn-link text-white p-0 fs-4 border-0">
              <i className="bi bi-send-fill text-primary"></i>
            </button>
          </form>
        </div>
      </div>

      {/* Floating toast notification */}
      {toastMessage && (
        <div 
          className="position-absolute bottom-0 mb-4 px-4 py-2 bg-success text-white rounded-pill fw-semibold shadow-lg text-center"
          style={{ zIndex: 100, animation: 'fadeIn 0.3s ease' }}
        >
          {toastMessage}
        </div>
      )}
    </div>
  )
}

export default Viewstory