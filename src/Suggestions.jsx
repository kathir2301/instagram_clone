import React from 'react'

function Suggestions({ suggestions, onFollowToggle }) {
  // Main user context
  const currentUser = {
    username: 'john_doe',
    profilePic: 'https://i.pravatar.cc/150?img=1',
    fullName: 'John Doe'
  }

  return (
    <div className="suggestions w-100 p-3 mt-3 text-white">
      {/* Current User Info Row */}
      <div className="d-flex align-items-center mb-4">
        <img
          className="rounded-circle m-1 border border-1 border-secondary"
          src={currentUser.profilePic}
          alt={currentUser.username}
          style={{ width: '50px', height: '50px', objectFit: 'cover' }}
        />
        <div className="ms-3">
          <h6 className="mb-0 text-white fw-bold">{currentUser.username}</h6>
          <small className="text-muted" style={{ fontSize: '0.8rem' }}>{currentUser.fullName}</small>
        </div>
        <button className="btn btn-link btn-sm ms-auto text-primary fw-semibold text-decoration-none">Switch</button>
      </div>

      {/* Suggestions section header */}
      <div className="d-flex justify-content-between mb-3 align-items-center">
        <span className="text-muted fw-bold" style={{ fontSize: '0.85rem' }}>Suggested for you</span>
        <button className="btn btn-link btn-sm text-white fw-semibold text-decoration-none p-0" style={{ fontSize: '0.8rem' }}>See All</button>
      </div>

      {/* Dynamic Suggestions List */}
      {suggestions && suggestions.length > 0 ? (
        suggestions.map((suggestion) => (
          <div className="d-flex align-items-center mb-3" key={suggestion.id}>
            <img
              className="rounded-circle border border-1 border-secondary"
              src={suggestion.profilePic}
              alt={suggestion.username}
              style={{ width: '38px', height: '38px', objectFit: 'cover' }}
            />
            <div className="ms-3">
              <div className="fw-semibold text-white" style={{ fontSize: '0.85rem' }}>{suggestion.username}</div>
              <small className="text-muted" style={{ fontSize: '0.75rem' }}>Suggested for you</small>
            </div>
            <button 
              className={`btn btn-link btn-sm ms-auto p-0 fw-semibold text-decoration-none ${suggestion.isFollowing ? 'text-white' : 'text-primary'}`}
              style={{ fontSize: '0.8rem' }}
              onClick={() => onFollowToggle(suggestion.id)}
            >
              {suggestion.isFollowing ? 'Following' : 'Follow'}
            </button>
          </div>
        ))
      ) : (
        <div className="text-muted small">Loading suggestions...</div>
      )}

      {/* Meta Footer */}
      <div className="mt-5 text-muted" style={{ fontSize: '0.7rem', color: '#737373', lineHeight: '1.5' }}>
        <p className="mb-1">About • Help • Press • API • Jobs • Privacy • Terms • Locations • Language</p>
        <p>© 2026 INSTAGRAM CLONE BY DEEPMIND ANTIGRAVITY</p>
      </div>
    </div>
  )
}

export default Suggestions
