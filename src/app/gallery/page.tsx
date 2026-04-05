'use client'

import { useState } from 'react'
import StickerGallery from '@/components/StickerGallery'
import { stickerGallery } from '@/data/stickers'

export default function GalleryPage() {
  const [filter, setFilter] = useState<string>('all')
  const [searchTerm, setSearchTerm] = useState('')

  const filtered = stickerGallery.filter((sticker) => {
    const matchesFilter = filter === 'all' || sticker.color === filter
    const matchesSearch = sticker.name.toLowerCase().includes(searchTerm.toLowerCase())
    return matchesFilter && matchesSearch
  })

  return (
    <>
      <section style={styles.hero}>
        <h1 style={styles.title}>Sticker Gallery</h1>
        <p style={styles.subtitle}>Browse and discover animated stickers</p>
      </section>

      <section style={styles.controls}>
        <input
          type="text"
          placeholder="Search stickers..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          style={styles.searchInput}
        />
        <div style={styles.filters}>
          <button
            onClick={() => setFilter('all')}
            style={{
              ...styles.filterBtn,
              ...(filter === 'all' ? styles.filterBtnActive : {}),
            }}
          >
            All
          </button>
          {['#f59e0b', '#ec4899', '#10b981', '#8b5cf6', '#ef4444', '#3b82f6'].map((color) => (
            <button
              key={color}
              onClick={() => setFilter(color)}
              style={{
                ...styles.filterBtn,
                ...(filter === color ? styles.filterBtnActive : {}),
              }}
            >
              <span style={{ ...styles.colorDot, background: color }} />
            </button>
          ))}
        </div>
      </section>

      <div style={styles.grid}>
        {filtered.map((sticker) => (
          <div
            key={sticker.id}
            style={{
              ...styles.stickerCard,
              animationDelay: sticker.delay,
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = 'scale(1.1) rotate(5deg)'
              e.currentTarget.style.boxShadow = '0 12px 40px rgba(124, 58, 237, 0.3)'
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = 'scale(1) rotate(0deg)'
              e.currentTarget.style.boxShadow = 'var(--shadow)'
            }}
          >
            <div
              style={{
                ...styles.stickerBg,
                background: `linear-gradient(135deg, ${sticker.color}20, ${sticker.color}40)`,
              }}
            >
              <span style={styles.emoji}>{sticker.emoji}</span>
            </div>
            <span style={styles.name}>{sticker.name}</span>
          </div>
        ))}
      </div>

      {filtered.length === 0 && (
        <div style={styles.empty}>
          <p>No stickers found matching your criteria.</p>
        </div>
      )}
    </>
  )
}

const styles: { [key: string]: React.CSSProperties } = {
  hero: {
    background: 'linear-gradient(135deg, #7c3aed, #ec4899)',
    padding: '60px 24px',
    textAlign: 'center',
  },
  title: {
    fontSize: '42px',
    fontWeight: 700,
    color: '#fff',
    marginBottom: '8px',
    fontFamily: 'Fredoka, sans-serif',
  },
  subtitle: {
    fontSize: '16px',
    color: 'rgba(255,255,255,0.9)',
  },
  controls: {
    maxWidth: '1200px',
    margin: '0 auto',
    padding: '32px 24px',
    display: 'flex',
    flexDirection: 'column',
    gap: '20px',
    alignItems: 'center',
  },
  searchInput: {
    width: '100%',
    maxWidth: '400px',
    padding: '12px 20px',
    borderRadius: '30px',
    border: '2px solid var(--border)',
    fontSize: '16px',
    fontFamily: 'Nunito, sans-serif',
    outline: 'none',
    transition: 'border-color 0.2s',
  },
  filters: {
    display: 'flex',
    gap: '12px',
    flexWrap: 'wrap',
    justifyContent: 'center',
  },
  filterBtn: {
    padding: '8px 16px',
    borderRadius: '20px',
    border: '2px solid var(--border)',
    background: 'var(--bg-card)',
    cursor: 'pointer',
    transition: 'all 0.2s',
    display: 'flex',
    alignItems: 'center',
    gap: '6px',
    fontFamily: 'Nunito, sans-serif',
    fontWeight: 600,
    fontSize: '14px',
  },
  filterBtnActive: {
    borderColor: 'var(--primary)',
    background: 'var(--primary)',
    color: '#fff',
  },
  colorDot: {
    width: '12px',
    height: '12px',
    borderRadius: '50%',
    display: 'inline-block',
  },
  grid: {
    maxWidth: '1200px',
    margin: '0 auto',
    padding: '0 24px 60px',
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(180px, 1fr))',
    gap: '24px',
  },
  stickerCard: {
    background: 'var(--bg-card)',
    borderRadius: 'var(--radius)',
    padding: '24px',
    textAlign: 'center',
    boxShadow: 'var(--shadow)',
    transition: 'all 0.3s ease',
    cursor: 'pointer',
  },
  stickerBg: {
    width: '100px',
    height: '100px',
    borderRadius: '50%',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    margin: '0 auto 16px',
  },
  emoji: {
    fontSize: '50px',
    animation: 'wiggle 2s ease-in-out infinite',
  },
  name: {
    fontSize: '16px',
    fontWeight: 600,
    color: 'var(--text)',
  },
  empty: {
    textAlign: 'center',
    padding: '60px 24px',
    color: 'var(--text-muted)',
    fontSize: '18px',
  },
}
