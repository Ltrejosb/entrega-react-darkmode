import { useState } from 'react'
import './Card.css'

const skills = ['React', 'JavaScript', 'CSS', 'Node.js', 'Git', 'HTML5']
const stats = [
  { label: 'Proyectos', value: 24 },
  { label: 'Commits', value: 312 },
  { label: 'Estrellas', value: 48 },
]

export default function Card() {
  const [activeTab, setActiveTab] = useState('sobre-mi')
  const [liked, setLiked] = useState(false)
  const [likeCount, setLikeCount] = useState(127)

  const handleLike = () => {
    setLiked(prev => !prev)
    setLikeCount(prev => liked ? prev - 1 : prev + 1)
  }

  return (
    <article className="card">
      <div className="card-banner" aria-hidden="true">
        <div className="banner-dots"></div>
      </div>

      <div className="card-top">
        <div className="avatar-wrapper">
          <div className="avatar" aria-label="Avatar">
            <svg width="52" height="52" viewBox="0 0 52 52" fill="none">
              <circle cx="26" cy="26" r="26" fill="var(--color-primary)" opacity="0.15"/>
              <circle cx="26" cy="22" r="9" fill="var(--color-primary)"/>
              <path d="M8 48c0-9.941 8.059-18 18-18s18 8.059 18 18" fill="var(--color-primary)" opacity="0.5"/>
            </svg>
          </div>
          <span className="status-dot" title="Disponible"></span>
        </div>
        <div className="card-actions">
          <button
            className={`btn-like ${liked ? 'liked' : ''}`}
            onClick={handleLike}
            aria-label={liked ? 'Quitar like' : 'Dar like'}
          >
            <svg width="15" height="15" viewBox="0 0 24 24"
              fill={liked ? 'currentColor' : 'none'}
              stroke="currentColor" strokeWidth="2">
              <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
            </svg>
            <span>{likeCount}</span>
          </button>
          <button className="btn-follow">Seguir</button>
        </div>
      </div>

      <div className="card-profile">
        <h1 className="profile-name">Luciano Trejos</h1>
        <p className="profile-role">Desarrollador Frontend · Talca, Chile</p>
        <p className="profile-bio">
          Apasionado por construir interfaces accesibles y rápidas.
          Actualmente aprendiendo React y explorando diseño de sistemas.
        </p>
      </div>

      <div className="stats-row">
        {stats.map(s => (
          <div className="stat-item" key={s.label}>
            <span className="stat-value">{s.value}</span>
            <span className="stat-label">{s.label}</span>
          </div>
        ))}
      </div>

      <div className="tabs" role="tablist">
        {['sobre-mi', 'habilidades'].map(tab => (
          <button key={tab} role="tab"
            aria-selected={activeTab === tab}
            className={`tab ${activeTab === tab ? 'active' : ''}`}
            onClick={() => setActiveTab(tab)}>
            {tab === 'sobre-mi' ? 'Sobre mí' : 'Habilidades'}
          </button>
        ))}
      </div>

      <div className="tab-content">
        {activeTab === 'sobre-mi' && (
          <div className="tab-panel">
            <p>Soy estudiante de Tec en Ciberseguridad en IPG y trabajo como desarrollador
            freelance. Me especializo en React y en construir experiencias de
            usuario que se sientan fluidas y naturales.</p>
            <div className="info-list">
              <div className="info-item">
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
                  <polyline points="22,6 12,13 2,6"/>
                </svg>
                <span>deftrejos@gmail.com</span>
              </div>
              <div className="info-item">
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/>
                  <circle cx="12" cy="10" r="3"/>
                </svg>
                <span>Talca, Chile</span>
              </div>
            </div>
          </div>
        )}
        {activeTab === 'habilidades' && (
          <div className="tab-panel">
            <p className="skills-intro">Tecnologías con las que trabajo actualmente:</p>
            <div className="skills-grid">
              {skills.map(skill => (
                <span key={skill} className="skill-tag">{skill}</span>
              ))}
            </div>
          </div>
        )}
      </div>
    </article>
  )
}