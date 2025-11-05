'use client'

import { useState, useEffect } from 'react'

interface Lead {
  id: string
  name: string
  address: string
  phone: string
  website: string
  rating: number | string
  totalReviews: number
  types: string[]
  leadScore: number
  leadReasons: string[]
  fetchedAt: string
}

export default function Dashboard() {
  const [leads, setLeads] = useState<Lead[]>([])
  const [filteredLeads, setFilteredLeads] = useState<Lead[]>([])
  const [loading, setLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState('')
  const [minScore, setMinScore] = useState(0)
  const [sortBy, setSortBy] = useState('score')

  // Load leads from the JSON file
  useEffect(() => {
    fetch('/api/leads')
      .then(res => res.json())
      .then(data => {
        setLeads(data)
        setFilteredLeads(data)
        setLoading(false)
      })
      .catch(error => {
        console.error('Error loading leads:', error)
        setLoading(false)
      })
  }, [])

  // Filter and sort leads
  useEffect(() => {
    let filtered = [...leads]

    // Search filter
    if (searchTerm) {
      filtered = filtered.filter(lead =>
        lead.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        lead.address.toLowerCase().includes(searchTerm.toLowerCase())
      )
    }

    // Score filter
    filtered = filtered.filter(lead => lead.leadScore >= minScore)

    // Sort
    if (sortBy === 'score') {
      filtered.sort((a, b) => b.leadScore - a.leadScore)
    } else if (sortBy === 'name') {
      filtered.sort((a, b) => a.name.localeCompare(b.name))
    } else if (sortBy === 'rating') {
      filtered.sort((a, b) => {
        const ratingA = typeof a.rating === 'number' ? a.rating : 0
        const ratingB = typeof b.rating === 'number' ? b.rating : 0
        return ratingA - ratingB
      })
    }

    setFilteredLeads(filtered)
  }, [searchTerm, minScore, sortBy, leads])

  const getScoreBadge = (score: number) => {
    if (score >= 70) return 'high'
    if (score >= 40) return 'medium'
    return 'low'
  }

  const getScoreLabel = (score: number) => {
    if (score >= 70) return 'High Priority'
    if (score >= 40) return 'Medium Priority'
    return 'Low Priority'
  }

  const stats = {
    total: leads.length,
    high: leads.filter(l => l.leadScore >= 70).length,
    medium: leads.filter(l => l.leadScore >= 40 && l.leadScore < 70).length,
    low: leads.filter(l => l.leadScore < 40).length,
  }

  if (loading) {
    return (
      <div className="container">
        <div className="loading">
          <h2>Loading leads...</h2>
        </div>
      </div>
    )
  }

  if (leads.length === 0) {
    return (
      <div className="container">
        <div className="header">
          <h1>🎯 Lead Management Dashboard</h1>
          <p>Find businesses that need digital presence</p>
        </div>
        <div className="no-leads">
          <h2>No leads found</h2>
          <p>
            To get started, you need to fetch leads using the script.<br />
            <br />
            1. Create a <code>.env</code> file with your Google Places API key<br />
            2. Run: <code>npm run fetch-leads</code><br />
            3. Refresh this page to see your leads
          </p>
        </div>
      </div>
    )
  }

  return (
    <div className="container">
      <div className="header">
        <h1>🎯 Lead Management Dashboard</h1>
        <p>Businesses that need your digital services</p>
      </div>

      <div className="stats">
        <div className="stat-card">
          <h3>Total Leads</h3>
          <div className="number">{stats.total}</div>
        </div>
        <div className="stat-card">
          <h3>High Priority</h3>
          <div className="number" style={{ color: '#e74c3c' }}>{stats.high}</div>
        </div>
        <div className="stat-card">
          <h3>Medium Priority</h3>
          <div className="number" style={{ color: '#f39c12' }}>{stats.medium}</div>
        </div>
        <div className="stat-card">
          <h3>Low Priority</h3>
          <div className="number" style={{ color: '#27ae60' }}>{stats.low}</div>
        </div>
      </div>

      <div className="filters">
        <h2>🔍 Filter Leads</h2>
        <div className="filter-group">
          <input
            type="text"
            placeholder="Search by name or address..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
          <select value={minScore} onChange={(e) => setMinScore(Number(e.target.value))}>
            <option value="0">All Scores</option>
            <option value="40">Score ≥ 40</option>
            <option value="70">Score ≥ 70</option>
          </select>
          <select value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
            <option value="score">Sort by Score</option>
            <option value="name">Sort by Name</option>
            <option value="rating">Sort by Rating</option>
          </select>
        </div>
      </div>

      <div className="leads-container">
        {filteredLeads.map((lead) => (
          <div key={lead.id} className="lead-card">
            <div className="lead-header">
              <div>
                <h2>{lead.name}</h2>
                <span className={`badge ${getScoreBadge(lead.leadScore)}`}>
                  {getScoreLabel(lead.leadScore)}
                </span>
              </div>
              <div className="lead-score">
                <div className="label">Lead Score</div>
                <div className="score">{lead.leadScore}</div>
              </div>
            </div>

            <div className="lead-info">
              <div className="info-item">
                <strong>📍 Address:</strong>
                <span>{lead.address}</span>
              </div>
              <div className="info-item">
                <strong>📞 Phone:</strong>
                <span>{lead.phone}</span>
              </div>
              <div className="info-item">
                <strong>🌐 Website:</strong>
                {lead.website !== 'None' ? (
                  <a href={lead.website} target="_blank" rel="noopener noreferrer">
                    {lead.website}
                  </a>
                ) : (
                  <span style={{ color: '#e74c3c', fontWeight: 'bold' }}>No Website</span>
                )}
              </div>
              <div className="info-item">
                <strong>⭐ Rating:</strong>
                <span>
                  {lead.rating !== 'N/A' ? `${lead.rating} (${lead.totalReviews} reviews)` : 'No ratings'}
                </span>
              </div>
            </div>

            {lead.leadReasons.length > 0 && (
              <div className="lead-reasons">
                <h3>💡 Why this is a good lead:</h3>
                <div className="reasons-list">
                  {lead.leadReasons.map((reason, index) => (
                    <span key={index} className="reason-tag">
                      {reason}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>
        ))}
      </div>

      {filteredLeads.length === 0 && (
        <div className="no-leads">
          <h2>No leads match your filters</h2>
          <p>Try adjusting your search criteria</p>
        </div>
      )}
    </div>
  )
}
