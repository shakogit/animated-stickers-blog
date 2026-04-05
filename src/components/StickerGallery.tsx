'use client'

import { stickerGallery } from '@/data/stickers'

export default function StickerGallery() {
  return (
    <section style={styles.section}>
      <div style={styles.header}>
        <h2 style={styles.title}>Animated Sticker Gallery</h2>
        <p style={styles.subtitle}>Hover to see stickers come alive!</p>
      </div>
      <div style={styles.grid}>
        {stickerGallery.map((sticker) => (
          <div
            key={sticker.id}
            style={{
              ...styles.stickerCard,
              animationDelay: sticker.delay,
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = 'scale(1.15) rotate(5deg)'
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
    </section>
  )
}

const styles: { [key: string]: React.CSSProperties } = {
  section: {
    padding: '60px 24px',
    maxWidth: '1200px',
    margin: '0 auto',
  },
  header: {
    textAlign: 'center',
    marginBottom: '40px',
  },
  title: {
    fontSize: '36px',
    fontWeight: 700,
    marginBottom: '8px',
    background: 'linear-gradient(135deg, var(--primary), var(--accent))',
    WebkitBackgroundClip: 'text',
    WebkitTextFillColor: 'transparent',
    fontFamily: 'Fredoka, sans-serif',
  },
  subtitle: {
    fontSize: '16px',
    color: 'var(--text-muted)',
  },
  grid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(150px, 1fr))',
    gap: '24px',
  },
  stickerCard: {
    background: 'var(--bg-card)',
    borderRadius: 'var(--radius)',
    padding: '20px',
    textAlign: 'center',
    boxShadow: 'var(--shadow)',
    transition: 'all 0.3s ease',
    cursor: 'pointer',
  },
  stickerBg: {
    width: '80px',
    height: '80px',
    borderRadius: '50%',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    margin: '0 auto 12px',
  },
  emoji: {
    fontSize: '40px',
    animation: 'wiggle 2s ease-in-out infinite',
  },
  name: {
    fontSize: '14px',
    fontWeight: 600,
    color: 'var(--text)',
  },
}
