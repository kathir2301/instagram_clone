import React from 'react'
import logo from './assets/Instagram-text-logo.png'
import iconLogo from './assets/Instagram_icon.png'

function Sidebar({ 
  activeTab, 
  setActiveTab, 
  onSearchClick, 
  onNotificationsClick, 
  onCreateClick,
  notificationsCount,
  isCollapsed
}) {
  return (
    <div className={`sidebar-container d-flex flex-column justify-content-between ${isCollapsed ? 'sidebar-collapsed' : ''}`}>
      <div className="d-flex flex-column">
        {/* Brand Logo (Text vs Icon logo based on collapse state) */}
        <div className="px-3 text-center text-lg-start">
          {!isCollapsed ? (
            <img className="logo-text" src={logo} alt="Instagram" />
          ) : (
            <img className="logo-icon" src={iconLogo} alt="Instagram Icon" style={{ width: '28px', height: '28px', objectFit: 'contain' }} />
          )}
        </div>

        {/* Links */}
        <div className="nav-links mt-2">
          {/* Home */}
          <div 
            className={`sidebar-link ${activeTab === 'home' ? 'active' : ''}`}
            onClick={() => setActiveTab('home')}
          >
            <i className={activeTab === 'home' ? 'bi bi-house-door-fill' : 'bi bi-house-door'}></i>
            <span className="d-none d-lg-inline">Home</span>
          </div>

          {/* Search */}
          <div className="sidebar-link" onClick={onSearchClick}>
            <i className="bi bi-search"></i>
            <span className="d-none d-lg-inline">Search</span>
          </div>

          {/* Explore */}
          <div 
            className={`sidebar-link ${activeTab === 'explore' ? 'active' : ''}`}
            onClick={() => setActiveTab('explore')}
          >
            <i className={activeTab === 'explore' ? 'bi bi-compass-fill' : 'bi bi-compass'}></i>
            <span className="d-none d-lg-inline">Explore</span>
          </div>

          {/* Reels (Dummy) */}
          <div className="sidebar-link">
            <i className="bi bi-play-btn"></i>
            <span className="d-none d-lg-inline">Reels</span>
          </div>

          {/* Messages */}
          <div 
            className={`sidebar-link ${activeTab === 'messages' ? 'active' : ''}`}
            onClick={() => setActiveTab('messages')}
          >
            <div className="position-relative">
              <i className={activeTab === 'messages' ? 'bi bi-send-fill' : 'bi bi-send'}></i>
              <span className="position-absolute top-0 start-100 translate-middle p-1 bg-danger border border-light rounded-circle" style={{ transform: 'translate(4px, -4px) !important' }}></span>
            </div>
            <span className="d-none d-lg-inline">Messages</span>
          </div>

          {/* Notifications */}
          <div className="sidebar-link" onClick={onNotificationsClick}>
            <div className="position-relative">
              <i className="bi bi-heart"></i>
              {notificationsCount > 0 && (
                <span className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger" style={{ fontSize: '0.65rem', transform: 'translate(10px, -6px) !important' }}>
                  {notificationsCount}
                </span>
              )}
            </div>
            <span className="d-none d-lg-inline">Notifications</span>
          </div>

          {/* Create Post */}
          <div className="sidebar-link" onClick={onCreateClick}>
            <i className="bi bi-plus-lg"></i>
            <span className="d-none d-lg-inline">Create</span>
          </div>

          {/* Profile */}
          <div 
            className={`sidebar-link ${activeTab === 'profile' ? 'active' : ''}`}
            onClick={() => setActiveTab('profile')}
          >
            <i className={activeTab === 'profile' ? 'bi bi-person-circle text-primary' : 'bi bi-person-circle'}></i>
            <span className="d-none d-lg-inline">Profile</span>
          </div>
        </div>
      </div>

      {/* Footer Links */}
      <div className="nav-links mb-4">
        <div className="sidebar-link">
          <i className="bi bi-list"></i>
          <span className="d-none d-lg-inline">More</span>
        </div>
        {!isCollapsed && (
          <div className="sidebar-link">
            <i className="bi bi-boxes"></i>
            <span className="d-none d-lg-inline text-muted" style={{ fontSize: '0.82rem' }}>Also from Meta</span>
          </div>
        )}
      </div>
    </div>
  )
}

export default Sidebar