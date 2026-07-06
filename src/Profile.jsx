import React, { useState } from 'react'

function Profile({ profile, posts, onOpenPostDetails }) {
  const [activeSubTab, setActiveSubTab] = useState('posts')

  // Filter posts belonging to the user
  const userPosts = posts.filter(post => post.username === profile.username)
  // Filter bookmarked/saved posts
  const savedPosts = posts.filter(post => post.isBookmarked)

  const displayedPosts = activeSubTab === 'posts' ? userPosts : savedPosts

  return (
    <div className="profile-container text-white">
      {/* Profile Header */}
      <div className="row mb-5 align-items-center">
        <div className="col-4 d-flex justify-content-center">
          <div className="gradient-border" style={{ width: '130px', height: '130px', padding: '4px' }}>
            <img 
              src={profile.profilePic} 
              alt={profile.username} 
              className="rounded-circle border border-3 border-dark" 
              style={{ width: '118px', height: '118px', objectFit: 'cover' }}
            />
          </div>
        </div>
        <div className="col-8">
          <div className="d-flex align-items-center mb-3 flex-wrap gap-3">
            <h3 className="mb-0 fw-semibold">{profile.username}</h3>
            <button className="btn btn-secondary btn-sm fw-semibold px-3" style={{ backgroundColor: '#262626', border: 'none' }}>Edit Profile</button>
            <button className="btn btn-secondary btn-sm fw-semibold px-3" style={{ backgroundColor: '#262626', border: 'none' }}>View Archive</button>
            <i className="bi bi-gear-wide-connected fs-5 cursor-pointer"></i>
          </div>
          
          <ul className="profile-stats-list mb-3">
            <li><strong className="text-white">{userPosts.length}</strong> posts</li>
            <li><strong className="text-white">12.8k</strong> followers</li>
            <li><strong className="text-white">482</strong> following</li>
          </ul>

          <div className="profile-bio">
            <h6 className="mb-1 fw-bold">John Doe</h6>
            <p className="text-muted mb-0">✨ Explorer of the digital world.</p>
            <p className="text-muted mb-0">💻 Crafting beautiful code & experiences.</p>
            <a href="https://github.com" className="text-primary text-decoration-none fw-semibold" target="_blank" rel="noreferrer">github.com/john_doe</a>
          </div>
        </div>
      </div>

      {/* Highlights Section */}
      <div className="d-flex gap-4 mb-5 overflow-auto pb-2">
        {[
          { name: 'Travels', icon: 'bi-airplane' },
          { name: 'Coding', icon: 'bi-code-slash' },
          { name: 'Vibes', icon: 'bi-music-note-beamed' },
          { name: 'Nature', icon: 'bi-tree' }
        ].map((highlight, idx) => (
          <div key={idx} className="d-flex flex-column align-items-center cursor-pointer">
            <div className="rounded-circle bg-dark border border-1 border-secondary d-flex justify-content-center align-items-center mb-2" style={{ width: '64px', height: '64px', backgroundColor: '#18181b' }}>
              <i className={`bi ${highlight.icon} fs-4 text-muted`}></i>
            </div>
            <span style={{ fontSize: '0.8rem' }}>{highlight.name}</span>
          </div>
        ))}
      </div>

      {/* Tabs */}
      <div className="profile-tabs mb-4">
        <button 
          className={`profile-tab-btn ${activeSubTab === 'posts' ? 'active' : ''}`}
          onClick={() => setActiveSubTab('posts')}
        >
          <i className="bi bi-grid-3x3"></i> POSTS
        </button>
        <button 
          className={`profile-tab-btn ${activeSubTab === 'saved' ? 'active' : ''}`}
          onClick={() => setActiveSubTab('saved')}
        >
          <i className="bi bi-bookmark"></i> SAVED
        </button>
      </div>

      {/* Posts Grid */}
      {displayedPosts.length > 0 ? (
        <div className="profile-grid">
          {displayedPosts.map((post) => (
            <div key={post.id} className="profile-grid-item" onClick={() => onOpenPostDetails(post)}>
              <img src={post.image} alt={post.caption} />
              <div className="profile-grid-overlay">
                <div className="d-flex gap-4">
                  <span><i className="bi bi-heart-fill me-1"></i> {post.likes}</span>
                  <span><i className="bi bi-chat-fill me-1"></i> {post.commentsList ? post.commentsList.length : post.comments}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="text-center py-5 text-muted">
          <i className="bi bi-camera fs-1 mb-2"></i>
          <h4>No posts yet</h4>
        </div>
      )}
    </div>
  )
}

export default Profile
