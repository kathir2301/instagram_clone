import React, { useState, useEffect } from 'react'
import Sidebar from './Sidebar'
import Feed from './Feed'
import Suggestions from './Suggestions'
import Profile from './Profile'
import Explore from './Explore'
import db from '../db/db.json'

function App() {
  // Lifted state initialized from db.json
  const [posts, setPosts] = useState([])
  const [stories, setStories] = useState([])
  const [profile, setProfile] = useState(null)
  const [suggestions, setSuggestions] = useState([])

  // Active view state ('home', 'explore', 'messages', 'profile')
  const [activeTab, setActiveTab] = useState('home')

  // Overlay panels and modal states
  const [showSearchPanel, setShowSearchPanel] = useState(false)
  const [showNotificationsPanel, setShowNotificationsPanel] = useState(false)
  const [showCreateModal, setShowCreateModal] = useState(false)
  const [activeDetailPost, setActiveDetailPost] = useState(null) // Global Post Detail Modal

  // Search input state
  const [searchQuery, setSearchQuery] = useState('')
  const [searchResults, setSearchResults] = useState([])

  // Chat/Messaging State
  const [selectedChatUser, setSelectedChatUser] = useState(null)
  const [chatMessages, setChatMessages] = useState({})
  const [chatInputText, setChatInputText] = useState('')

  // Create post state
  const [newPostImage, setNewPostImage] = useState('')
  const [newPostCaption, setNewPostCaption] = useState('')
  const [newPostLocation, setNewPostLocation] = useState('')

  // Detail Modal Comment state
  const [detailCommentText, setDetailCommentText] = useState('')

  // Notifications mock data
  const [notifications] = useState([
    { id: 1, type: 'like', username: 'emma_watson', text: 'liked your post.', time: '2h ago', profilePic: 'https://i.pravatar.cc/150?img=5' },
    { id: 2, type: 'follow', username: 'alex_smith', text: 'started following you.', time: '5h ago', profilePic: 'https://i.pravatar.cc/150?img=8' },
    { id: 3, type: 'comment', username: 'travel_girl', text: 'commented: "Absolutely gorgeous view! 😍"', time: '1d ago', profilePic: 'https://i.pravatar.cc/150?img=15' }
  ])

  // Preset images for Create Post
  const imagePresets = [
    'https://picsum.photos/id/1015/600/600',
    'https://picsum.photos/id/1025/600/600',
    'https://picsum.photos/id/1035/600/600',
    'https://picsum.photos/id/1043/600/600',
    'https://picsum.photos/id/1052/600/600',
    'https://picsum.photos/id/1060/600/600'
  ]

  // Load and enrich mock database on component mount
  useEffect(() => {
    // Enrich posts with default comments list
    const enrichedPosts = db.posts.map((post) => ({
      ...post,
      commentsList: [
        { username: 'alex_smith', text: 'Insane shot! Keep it up!' },
        { username: 'travel_girl', text: 'Wow, addition to my bucket list.' }
      ]
    }))
    setPosts(enrichedPosts)
    setStories(db.story)
    setProfile(db.profile)
    setSuggestions(db.suggestions)

    // Prepopulate chat histories
    const initialChats = {}
    db.suggestions.forEach(user => {
      initialChats[user.id] = [
        { id: 1, sender: 'them', text: `Hey there! How's your weekend going?` }
      ]
    })
    setChatMessages(initialChats)
  }, [])

  // Handle post double tap or heart click likes
  const handleLikePost = (postId) => {
    setPosts((prevPosts) =>
      prevPosts.map((post) => {
        if (post.id === postId) {
          const updatedLike = !post.isLiked
          const updatedPost = {
            ...post,
            isLiked: updatedLike,
            likes: updatedLike ? post.likes + 1 : post.likes - 1
          }
          // If this post is currently active in the detail modal, update it too
          if (activeDetailPost && activeDetailPost.id === postId) {
            setActiveDetailPost(updatedPost)
          }
          return updatedPost
        }
        return post
      })
    )
  }

  // Handle saving / bookmarking post
  const handleBookmarkPost = (postId) => {
    setPosts((prevPosts) =>
      prevPosts.map((post) => {
        if (post.id === postId) {
          const updatedPost = {
            ...post,
            isBookmarked: !post.isBookmarked
          }
          // If this post is currently active in the detail modal, update it too
          if (activeDetailPost && activeDetailPost.id === postId) {
            setActiveDetailPost(updatedPost)
          }
          return updatedPost
        }
        return post
      })
    )
  }

  // Add comment to post
  const handleAddComment = (postId, text) => {
    setPosts((prevPosts) =>
      prevPosts.map((post) => {
        if (post.id === postId) {
          const updatedPost = {
            ...post,
            commentsList: [
              ...(post.commentsList || []),
              { username: profile ? profile.username : 'john_doe', text }
            ]
          }
          // If this post is currently active in the detail modal, update it too
          if (activeDetailPost && activeDetailPost.id === postId) {
            setActiveDetailPost(updatedPost)
          }
          return updatedPost
        }
        return post
      })
    )
  }

  // Follow / Unfollow suggestion toggle
  const handleToggleFollowSuggestion = (id) => {
    setSuggestions((prevSuggestions) =>
      prevSuggestions.map((s) => {
        if (s.id === id) {
          return {
            ...s,
            isFollowing: !s.isFollowing
          }
        }
        return s
      })
    )
  }

  // Search filter
  useEffect(() => {
    if (searchQuery.trim() === '') {
      setSearchResults([])
      return
    }
    const query = searchQuery.toLowerCase()
    const allUsers = [...suggestions, ...(profile ? [profile] : [])]
    const filtered = allUsers.filter(user => user.username.toLowerCase().includes(query))
    setSearchResults(filtered)
  }, [searchQuery, suggestions, profile])

  // Send Direct Message
  const handleSendMessage = (e) => {
    e.preventDefault()
    if (!chatInputText.trim() || !selectedChatUser) return

    const userId = selectedChatUser.id
    const userMsgs = chatMessages[userId] || []

    const userMessage = {
      id: Date.now(),
      sender: 'me',
      text: chatInputText
    }

    setChatMessages({
      ...chatMessages,
      [userId]: [...userMsgs, userMessage]
    })
    setChatInputText('')

    // Simulate Reply
    setTimeout(() => {
      const replies = [
        "That sounds super cool!",
        "Let's catch up sometime next week.",
        "Check out my new post on my feed!",
        "Haha totally agree! 😂",
        "Could you send me that link?"
      ]
      const randomReply = replies[Math.floor(Math.random() * replies.length)]
      const replyMessage = {
        id: Date.now() + 1,
        sender: 'them',
        text: randomReply
      }

      setChatMessages((prev) => ({
        ...prev,
        [userId]: [...(prev[userId] || []), replyMessage]
      }))
    }, 1200)
  }

  // Handle post creation submission
  const handleCreatePostSubmit = (e) => {
    e.preventDefault()
    const imageToUse = newPostImage.trim() || imagePresets[Math.floor(Math.random() * imagePresets.length)]
    
    const newPost = {
      id: Date.now(),
      username: profile ? profile.username : 'john_doe',
      profilePic: profile ? profile.profilePic : 'https://i.pravatar.cc/150?img=1',
      location: newPostLocation.trim() || 'Everywhere',
      image: imageToUse,
      caption: newPostCaption.trim() || 'No caption provided.',
      likes: 0,
      comments: 0,
      timestamp: 'Just now',
      repost: 0,
      isLiked: false,
      isBookmarked: false,
      commentsList: []
    }

    setPosts([newPost, ...posts])
    setNewPostCaption('')
    setNewPostLocation('')
    setNewPostImage('')
    setShowCreateModal(false)
  }

  // Toggle Panel Helper to ensure mutual exclusivity
  const togglePanel = (panel) => {
    if (panel === 'search') {
      setShowSearchPanel(!showSearchPanel)
      setShowNotificationsPanel(false)
    } else if (panel === 'notifications') {
      setShowNotificationsPanel(!showNotificationsPanel)
      setShowSearchPanel(false)
    } else {
      setShowSearchPanel(false)
      setShowNotificationsPanel(false)
    }
  }

  // Handle Detail Modal Comments
  const handleDetailCommentSubmit = (e) => {
    e.preventDefault()
    if (!detailCommentText.trim() || !activeDetailPost) return
    handleAddComment(activeDetailPost.id, detailCommentText)
    setDetailCommentText('')
  }

  // Sidebar is collapsed if search panel or notification panel is open
  const isSidebarCollapsed = showSearchPanel || showNotificationsPanel

  return (
    <div className="d-flex vh-100 overflow-hidden bg-black text-white">
      {/* Sidebar Navigation */}
      <div 
        className={`w-20 ${isSidebarCollapsed ? 'sidebar-collapsed' : ''}`} 
        style={{ zIndex: 1010 }}
      >
        <Sidebar 
          activeTab={activeTab} 
          setActiveTab={(tab) => {
            setActiveTab(tab)
            togglePanel('none') // Close sliding panels on tab change
          }}
          onSearchClick={() => togglePanel('search')}
          onMessagesClick={() => {
            setActiveTab('messages')
            togglePanel('none')
            // Default to first chat recipient
            if (!selectedChatUser && suggestions.length > 0) {
              setSelectedChatUser(suggestions[0])
            }
          }}
          onNotificationsClick={() => togglePanel('notifications')}
          onCreateClick={() => setShowCreateModal(true)}
          notificationsCount={notifications.length}
          isCollapsed={isSidebarCollapsed}
        />
      </div>

      {/* Main View Area */}
      <div className="flex-grow-1 overflow-y-auto" style={{ height: '100vh', position: 'relative' }}>
        {/* Render Viewports based on activeTab */}
        {activeTab === 'home' && (
          <div className="container py-4">
            <div className="row justify-content-center">
              {/* Feed Column */}
              <div className="col-lg-7 col-md-9">
                <Feed 
                  posts={posts} 
                  stories={stories}
                  onLike={handleLikePost}
                  onComment={handleAddComment}
                  onBookmark={handleBookmarkPost}
                  onOpenPostDetails={setActiveDetailPost}
                />
              </div>

              {/* Suggestions Side Column */}
              <div className="col-lg-4 d-none d-lg-block">
                <Suggestions 
                  suggestions={suggestions}
                  onFollowToggle={handleToggleFollowSuggestion}
                />
              </div>
            </div>
          </div>
        )}

        {activeTab === 'explore' && (
          <Explore 
            posts={posts} 
            onOpenPostDetails={setActiveDetailPost} 
          />
        )}

        {activeTab === 'profile' && profile && (
          <Profile 
            profile={profile} 
            posts={posts}
            onOpenPostDetails={setActiveDetailPost}
          />
        )}

        {activeTab === 'messages' && (
          <div className="messages-viewport w-100">
            {/* Direct messages sidebar */}
            <div className="inbox-sidebar">
              <div className="p-3 border-bottom border-secondary d-flex align-items-center justify-content-between">
                <h5 className="mb-0 fw-bold">{profile ? profile.username : 'john_doe'} <i className="bi bi-chevron-down fs-6 ms-1"></i></h5>
                <i className="bi bi-pencil-square fs-5 cursor-pointer text-white"></i>
              </div>
              <div className="p-3">
                <span className="fw-semibold" style={{ fontSize: '0.95rem' }}>Messages</span>
              </div>
              <div className="flex-grow-1 overflow-auto px-2">
                {suggestions.map((user) => {
                  const lastMsgQueue = chatMessages[user.id] || []
                  const lastMsg = lastMsgQueue[lastMsgQueue.length - 1]?.text || 'Active 1h ago'
                  
                  return (
                    <div 
                      key={user.id} 
                      className={`d-flex align-items-center p-2 rounded cursor-pointer mb-2 ${selectedChatUser?.id === user.id ? 'bg-secondary' : 'bg-transparent'}`}
                      style={{ transition: 'background-color 0.2s', backgroundColor: selectedChatUser?.id === user.id ? '#262626' : 'transparent' }}
                      onClick={() => setSelectedChatUser(user)}
                    >
                      <img 
                        src={user.profilePic} 
                        alt={user.username} 
                        className="rounded-circle me-3" 
                        style={{ width: '48px', height: '48px', objectFit: 'cover' }}
                      />
                      <div className="flex-grow-1 min-w-0">
                        <div className="fw-semibold text-white text-truncate" style={{ fontSize: '0.9rem' }}>{user.username}</div>
                        <small className="text-muted text-truncate d-block" style={{ fontSize: '0.78rem' }}>{lastMsg}</small>
                      </div>
                    </div>
                  )
                })}
              </div>
            </div>

            {/* Conversation Active Window */}
            <div className="inbox-chat-pane">
              {selectedChatUser ? (
                <div className="chat-window">
                  {/* Chat Header */}
                  <div className="p-3 border-bottom border-secondary d-flex align-items-center justify-content-between bg-black">
                    <div className="d-flex align-items-center">
                      <img 
                        src={selectedChatUser.profilePic} 
                        alt={selectedChatUser.username} 
                        className="rounded-circle me-3" 
                        style={{ width: '40px', height: '40px', objectFit: 'cover' }}
                      />
                      <div>
                        <h6 className="mb-0 text-white fw-bold">{selectedChatUser.username}</h6>
                        <small className="text-muted" style={{ fontSize: '0.72rem' }}>Active 1h ago</small>
                      </div>
                    </div>
                    <div className="d-flex gap-3 text-muted fs-5">
                      <i className="bi bi-telephone cursor-pointer text-white"></i>
                      <i className="bi bi-camera-video cursor-pointer text-white"></i>
                      <i className="bi bi-info-circle cursor-pointer text-white"></i>
                    </div>
                  </div>

                  {/* Messages Bubble List */}
                  <div className="chat-messages bg-black">
                    {(chatMessages[selectedChatUser.id] || []).map((msg) => (
                      <div 
                        key={msg.id} 
                        className={`chat-bubble ${msg.sender === 'me' ? 'sent' : 'received'}`}
                      >
                        {msg.text}
                      </div>
                    ))}
                  </div>

                  {/* Message Input Box */}
                  <form onSubmit={handleSendMessage} className="chat-input-area">
                    <i className="bi bi-emoji-smile text-muted me-2 fs-5 cursor-pointer"></i>
                    <input
                      type="text"
                      className="chat-input text-white"
                      placeholder="Message..."
                      value={chatInputText}
                      onChange={(e) => setChatInputText(e.target.value)}
                    />
                    {chatInputText.trim() ? (
                      <button type="submit" className="comment-btn">Send</button>
                    ) : (
                      <div className="d-flex gap-3 text-white fs-5">
                        <i className="bi bi-image cursor-pointer"></i>
                        <i className="bi bi-heart cursor-pointer"></i>
                      </div>
                    )}
                  </form>
                </div>
              ) : (
                <div className="inbox-empty-state">
                  <div className="rounded-circle border border-2 border-white d-flex justify-content-center align-items-center mb-3" style={{ width: '96px', height: '96px' }}>
                    <i className="bi bi-send fs-1 text-white" style={{ transform: 'rotate(45deg) translate(-2px, 4px)' }}></i>
                  </div>
                  <h4 className="text-white fw-bold">Your Messages</h4>
                  <p className="text-muted" style={{ maxWidth: '280px', fontSize: '0.9rem' }}>Send private photos and messages to a friend or group.</p>
                  <button className="btn btn-primary fw-semibold px-3 py-1.5" onClick={() => togglePanel('search')}>Send Message</button>
                </div>
              )}
            </div>
          </div>
        )}
      </div>

      {/* Slide-out Panels (Search & Notifications) */}

      {/* 1. Search Panel */}
      <div className={`slide-panel ${showSearchPanel ? 'open' : ''}`}>
        <h4 className="fw-bold mb-3">Search</h4>
        <div className="mb-4">
          <input
            type="text"
            className="form-control bg-dark border-secondary text-white"
            placeholder="Search username..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
        <hr className="border-secondary" />
        <div className="search-results-list">
          {searchResults.length > 0 ? (
            searchResults.map((user) => (
              <div 
                key={user.id} 
                className="search-item d-flex align-items-center mb-2"
                onClick={() => {
                  if (user.username === (profile ? profile.username : '')) {
                    setActiveTab('profile')
                  } else {
                    // Simulating selecting a chat recipient instead
                    setActiveTab('messages')
                    setSelectedChatUser(user)
                  }
                  togglePanel('none')
                }}
              >
                <img 
                  src={user.profilePic} 
                  alt={user.username} 
                  className="rounded-circle me-3" 
                  style={{ width: '44px', height: '44px', objectFit: 'cover' }}
                />
                <div>
                  <h6 className="mb-0 text-white fw-semibold">{user.username}</h6>
                  <small className="text-muted">Suggested follower</small>
                </div>
              </div>
            ))
          ) : searchQuery.trim() !== '' ? (
            <div className="text-muted text-center mt-4">No results found</div>
          ) : (
            <div className="text-muted text-center mt-4">Type a username to start searching</div>
          )}
        </div>
      </div>

      {/* 2. Notifications Panel */}
      <div className={`slide-panel ${showNotificationsPanel ? 'open' : ''}`}>
        <h4 className="fw-bold mb-3">Notifications</h4>
        <hr className="border-secondary" />
        <div className="search-results-list">
          {notifications.map((notif) => (
            <div key={notif.id} className="d-flex align-items-center mb-3">
              <img 
                src={notif.profilePic} 
                alt={notif.username} 
                className="rounded-circle me-3" 
                style={{ width: '38px', height: '38px', objectFit: 'cover' }}
              />
              <div className="flex-grow-1">
                <span className="fw-semibold text-white me-1">{notif.username}</span>
                <span className="text-white">{notif.text}</span>
                <div className="text-muted" style={{ fontSize: '0.72rem' }}>{notif.time}</div>
              </div>
              {notif.type === 'follow' && (
                <button className="btn btn-primary btn-sm px-3 fw-semibold" style={{ fontSize: '0.8rem' }}>Follow Back</button>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Create Post Modal Overlay */}
      {showCreateModal && (
        <div className="custom-modal-overlay" onClick={() => setShowCreateModal(false)}>
          <div className="custom-modal-content border-secondary" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header-custom border-secondary">
              <h5>Create New Post</h5>
              <button className="close-modal-btn" onClick={() => setShowCreateModal(false)}>&times;</button>
            </div>
            <form onSubmit={handleCreatePostSubmit}>
              <div className="modal-body-custom">
                {/* Select Image */}
                <div className="mb-3">
                  <label className="form-label text-muted fw-semibold">Select image preset or enter custom URL</label>
                  <div className="d-flex gap-2 mb-2 overflow-auto pb-1">
                    {imagePresets.map((url, i) => (
                      <img 
                        key={i} 
                        src={url} 
                        alt="preset" 
                        className={`rounded cursor-pointer ${newPostImage === url ? 'border border-primary border-3' : 'opacity-70'}`}
                        style={{ width: '60px', height: '60px', objectFit: 'cover' }}
                        onClick={() => setNewPostImage(url)}
                      />
                    ))}
                  </div>
                  <input
                    type="url"
                    className="form-control bg-dark border-secondary text-white"
                    placeholder="Or enter custom image URL..."
                    value={newPostImage}
                    onChange={(e) => setNewPostImage(e.target.value)}
                  />
                </div>

                {/* Caption */}
                <div className="mb-3">
                  <label className="form-label text-muted fw-semibold">Caption</label>
                  <textarea
                    rows="3"
                    className="form-control bg-dark border-secondary text-white"
                    placeholder="Write a caption..."
                    value={newPostCaption}
                    onChange={(e) => setNewPostCaption(e.target.value)}
                  ></textarea>
                </div>

                {/* Location */}
                <div className="mb-3">
                  <label className="form-label text-muted fw-semibold">Location</label>
                  <input
                    type="text"
                    className="form-control bg-dark border-secondary text-white"
                    placeholder="Add location (e.g. Paris, France)"
                    value={newPostLocation}
                    onChange={(e) => setNewPostLocation(e.target.value)}
                  />
                </div>

                {/* Actions */}
                <div className="d-flex gap-2 justify-content-end mt-4">
                  <button 
                    type="button" 
                    className="btn btn-secondary border-0" 
                    style={{ backgroundColor: '#262626' }}
                    onClick={() => setShowCreateModal(false)}
                  >
                    Cancel
                  </button>
                  <button type="submit" className="btn btn-primary px-4 fw-semibold">Share</button>
                </div>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Global Post Details Modal Overlay */}
      {activeDetailPost && (
        <div className="custom-modal-overlay" onClick={() => setActiveDetailPost(null)}>
          <div className="custom-modal-content border-secondary" style={{ maxWidth: '850px', width: '90%' }} onClick={(e) => e.stopPropagation()}>
            <div className="row g-0">
              {/* Left Side: Post Image */}
              <div className="col-md-7 d-flex align-items-center bg-black">
                <img 
                  src={activeDetailPost.image} 
                  alt={activeDetailPost.caption} 
                  className="w-100 h-100" 
                  style={{ objectFit: 'contain', maxHeight: '550px' }}
                />
              </div>

              {/* Right Side: Details and Comments */}
              <div className="col-md-5 d-flex flex-column" style={{ maxHeight: '550px' }}>
                <div className="modal-header-custom border-secondary p-3">
                  <div className="d-flex align-items-center">
                    <img 
                      src={activeDetailPost.profilePic} 
                      alt={activeDetailPost.username} 
                      className="rounded-circle me-2" 
                      style={{ width: '32px', height: '32px', objectFit: 'cover' }}
                    />
                    <strong className="text-white">{activeDetailPost.username}</strong>
                  </div>
                  <button className="close-modal-btn" onClick={() => setActiveDetailPost(null)}>&times;</button>
                </div>

                {/* Comment area */}
                <div className="flex-grow-1 overflow-auto p-3" style={{ backgroundColor: '#121212', height: '350px' }}>
                  {/* Caption */}
                  <div className="d-flex mb-3">
                    <img 
                      src={activeDetailPost.profilePic} 
                      alt={activeDetailPost.username} 
                      className="rounded-circle me-2" 
                      style={{ width: '32px', height: '32px', objectFit: 'cover', flexShrink: 0 }}
                    />
                    <div>
                      <strong className="text-white me-2">{activeDetailPost.username}</strong>
                      <span>{activeDetailPost.caption}</span>
                      <div className="text-muted mt-1" style={{ fontSize: '0.75rem' }}>{activeDetailPost.timestamp}</div>
                    </div>
                  </div>

                  <hr className="border-secondary my-2" />

                  {/* Dynamic Comments List */}
                  {activeDetailPost.commentsList && activeDetailPost.commentsList.length > 0 ? (
                    activeDetailPost.commentsList.map((c, i) => (
                      <div key={i} className="d-flex mb-3 align-items-start">
                        <div className="rounded-circle bg-secondary me-2 d-flex justify-content-center align-items-center" style={{ width: '32px', height: '32px', fontSize: '0.8rem', color: '#fff', flexShrink: 0 }}>
                          {c.username.slice(0, 2).toUpperCase()}
                        </div>
                        <div>
                          <strong className="text-white me-2">{c.username}</strong>
                          <span>{c.text}</span>
                        </div>
                      </div>
                    ))
                  ) : (
                    <div className="text-center py-4 text-muted">
                      <p style={{ fontSize: '0.9rem' }}>No comments yet. Be the first to reply!</p>
                    </div>
                  )}
                </div>

                {/* Like / Share Panel */}
                <div className="p-3 border-top border-secondary" style={{ backgroundColor: '#121212' }}>
                  <div className="d-flex justify-content-between fs-4 mb-2">
                    <div className="d-flex gap-3">
                      <i 
                        className={`bi cursor-pointer ${activeDetailPost.isLiked ? 'bi-heart-fill liked' : 'bi-heart'}`}
                        onClick={() => handleLikePost(activeDetailPost.id)}
                      ></i>
                      <i className="bi bi-chat"></i>
                      <i className="bi bi-send"></i>
                    </div>
                    <i 
                      className={`bi cursor-pointer ${activeDetailPost.isBookmarked ? 'bi-bookmark-fill text-white' : 'bi-bookmark'}`}
                      onClick={() => handleBookmarkPost(activeDetailPost.id)}
                    ></i>
                  </div>
                  <div>
                    <strong className="text-white">{activeDetailPost.likes.toLocaleString()} likes</strong>
                  </div>
                  <div className="text-muted" style={{ fontSize: '0.75rem' }}>{activeDetailPost.timestamp}</div>
                </div>

                {/* Comment Input */}
                <form onSubmit={handleDetailCommentSubmit} className="comment-input-area border-secondary">
                  <i className="bi bi-emoji-smile text-muted me-2 fs-5 cursor-pointer"></i>
                  <input
                    type="text"
                    className="comment-input text-white"
                    placeholder="Add a comment..."
                    value={detailCommentText}
                    onChange={(e) => setDetailCommentText(e.target.value)}
                  />
                  <button type="submit" className="comment-btn">Post</button>
                </form>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default App