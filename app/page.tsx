'use client'

import { useState } from 'react'
import styles from './page.module.css'

interface Lead {
  brandName: string
  industry: string
  location: string
  website?: string
  instagram?: string
  description: string
  whyGoodFit: string
  estimatedBudget: string
  contactStrategy: string
}

export default function Home() {
  const [loading, setLoading] = useState(false)
  const [leads, setLeads] = useState<Lead[]>([])
  const [searchParams, setSearchParams] = useState({
    industry: 'Fashion',
    location: 'India',
    count: 10
  })

  const industries = ['Fashion', 'Tech', 'F&B', 'Lifestyle', 'Beauty', 'Entertainment']
  const locations = ['India', 'UAE', 'UK', 'USA']

  const handleSearch = async () => {
    setLoading(true)
    setLeads([])

    try {
      const response = await fetch('/api/research', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(searchParams)
      })

      const data = await response.json()
      setLeads(data.leads || [])
    } catch (error) {
      console.error('Search failed:', error)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className={styles.container}>
      <div className={styles.hero}>
        <div className={styles.logo}>
          <span className={styles.logoText}>NODI</span>
          <span className={styles.logoAccent}>VERSE</span>
        </div>
        <h1 className={styles.title}>Lead Research Agent</h1>
        <p className={styles.subtitle}>AI-Powered Premium Brand Discovery</p>
      </div>

      <div className={styles.searchPanel}>
        <div className={styles.filters}>
          <div className={styles.filterGroup}>
            <label>Industry</label>
            <select
              value={searchParams.industry}
              onChange={(e) => setSearchParams({...searchParams, industry: e.target.value})}
            >
              {industries.map(ind => (
                <option key={ind} value={ind}>{ind}</option>
              ))}
            </select>
          </div>

          <div className={styles.filterGroup}>
            <label>Location</label>
            <select
              value={searchParams.location}
              onChange={(e) => setSearchParams({...searchParams, location: e.target.value})}
            >
              {locations.map(loc => (
                <option key={loc} value={loc}>{loc}</option>
              ))}
            </select>
          </div>

          <div className={styles.filterGroup}>
            <label>Leads to Find</label>
            <input
              type="number"
              min="5"
              max="50"
              value={searchParams.count}
              onChange={(e) => setSearchParams({...searchParams, count: parseInt(e.target.value)})}
            />
          </div>
        </div>

        <button
          className={styles.searchBtn}
          onClick={handleSearch}
          disabled={loading}
        >
          {loading ? 'RESEARCHING...' : 'FIND LEADS'}
        </button>
      </div>

      {loading && (
        <div className={styles.loadingState}>
          <div className={styles.spinner}></div>
          <p>Analyzing premium brands...</p>
        </div>
      )}

      {leads.length > 0 && (
        <div className={styles.results}>
          <div className={styles.resultsHeader}>
            <h2>Found {leads.length} Premium Leads</h2>
          </div>

          <div className={styles.leadsGrid}>
            {leads.map((lead, idx) => (
              <div key={idx} className={styles.leadCard}>
                <div className={styles.leadHeader}>
                  <h3>{lead.brandName}</h3>
                  <span className={styles.industry}>{lead.industry}</span>
                </div>

                <div className={styles.leadInfo}>
                  <p className={styles.location}>📍 {lead.location}</p>
                  <p className={styles.description}>{lead.description}</p>
                </div>

                <div className={styles.leadDetails}>
                  <div className={styles.detailSection}>
                    <h4>Why Good Fit</h4>
                    <p>{lead.whyGoodFit}</p>
                  </div>

                  <div className={styles.detailSection}>
                    <h4>Estimated Budget</h4>
                    <p>{lead.estimatedBudget}</p>
                  </div>

                  <div className={styles.detailSection}>
                    <h4>Contact Strategy</h4>
                    <p>{lead.contactStrategy}</p>
                  </div>
                </div>

                <div className={styles.leadLinks}>
                  {lead.website && (
                    <a href={lead.website} target="_blank" rel="noopener noreferrer">
                      🌐 Website
                    </a>
                  )}
                  {lead.instagram && (
                    <a href={lead.instagram} target="_blank" rel="noopener noreferrer">
                      📸 Instagram
                    </a>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      <div className={styles.footer}>
        <p>Powered by AI • Built for Nodi Verse</p>
      </div>
    </div>
  )
}
