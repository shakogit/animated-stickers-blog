import Link from 'next/link'
import StickerGallery from '@/components/StickerGallery'
import BlogCard from '@/components/BlogCard'
import { blogPosts } from '@/data/posts'

export default function Home() {
  const featuredPosts = blogPosts.slice(0, 3)

  return (
    <>
      <section style={styles.hero}>
        <div style={styles.heroContent}>
          <h1 style={styles.title}>
            Discover Amazing
            <span style={styles.highlight}> Animated Stickers</span>
          </h1>
          <p style={styles.subtitle}>
            Explore the world of animated stickers. Find tutorials, trends, and inspiration to make your messages pop!
          </p>
          <div style={styles.buttons}>
            <Link href="/gallery" style={styles.primaryButton}>
              Browse Gallery
            </Link>
            <Link href="/blog" style={styles.secondaryButton}>
              Read Blog
            </Link>
          </div>
          <div style={styles.heroStickers}>
            <span style={{ ...styles.floatingSticker, animationDelay: '0s' }}>💃</span>
            <span style={{ ...styles.floatingSticker, animationDelay: '0.5s' }}>🎉</span>
            <span style={{ ...styles.floatingSticker, animationDelay: '1s' }}>✨</span>
            <span style={{ ...styles.floatingSticker, animationDelay: '1.5s' }}>🔥</span>
            <span style={{ ...styles.floatingSticker, animationDelay: '2s' }}>❤️</span>
          </div>
        </div>
      </section>

      <StickerGallery />

      <section style={styles.featuredSection}>
        <div style={styles.featuredHeader}>
          <h2 style={styles.featuredTitle}>Latest Blog Posts</h2>
          <Link href="/blog" style={styles.viewAll}>View All →</Link>
        </div>
        <div style={styles.postsGrid}>
          {featuredPosts.map((post) => (
            <BlogCard key={post.id} post={post} />
          ))}
        </div>
      </section>
    </>
  )
}

const styles: { [key: string]: React.CSSProperties } = {
  hero: {
    background: 'linear-gradient(135deg, #7c3aed 0%, #ec4899 50%, #f59e0b 100%)',
    padding: '100px 24px 120px',
    textAlign: 'center',
    position: 'relative',
    overflow: 'hidden',
  },
  heroContent: {
    maxWidth: '800px',
    margin: '0 auto',
    position: 'relative',
    zIndex: 1,
  },
  title: {
    fontSize: '56px',
    fontWeight: 700,
    color: '#fff',
    marginBottom: '20px',
    fontFamily: 'Fredoka, sans-serif',
    lineHeight: 1.2,
  },
  highlight: {
    display: 'block',
    textShadow: '0 4px 20px rgba(0,0,0,0.2)',
  },
  subtitle: {
    fontSize: '18px',
    color: 'rgba(255,255,255,0.9)',
    marginBottom: '32px',
    maxWidth: '600px',
    margin: '0 auto 32px',
  },
  buttons: {
    display: 'flex',
    gap: '16px',
    justifyContent: 'center',
    flexWrap: 'wrap',
  },
  primaryButton: {
    background: '#fff',
    color: 'var(--primary)',
    padding: '14px 32px',
    borderRadius: '30px',
    fontWeight: 700,
    fontSize: '16px',
    fontFamily: 'Nunito, sans-serif',
    transition: 'all 0.3s ease',
    boxShadow: '0 4px 15px rgba(0,0,0,0.2)',
  },
  secondaryButton: {
    background: 'transparent',
    color: '#fff',
    padding: '14px 32px',
    borderRadius: '30px',
    fontWeight: 700,
    fontSize: '16px',
    fontFamily: 'Nunito, sans-serif',
    border: '2px solid rgba(255,255,255,0.5)',
    transition: 'all 0.3s ease',
  },
  heroStickers: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    pointerEvents: 'none',
  },
  floatingSticker: {
    position: 'absolute',
    fontSize: '48px',
    animation: 'float 3s ease-in-out infinite',
    opacity: 0.3,
  },
  featuredSection: {
    maxWidth: '1200px',
    margin: '0 auto',
    padding: '60px 24px',
  },
  featuredHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '32px',
  },
  featuredTitle: {
    fontSize: '32px',
    fontWeight: 700,
    fontFamily: 'Fredoka, sans-serif',
  },
  viewAll: {
    color: 'var(--primary)',
    fontWeight: 600,
    fontSize: '16px',
  },
  postsGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))',
    gap: '24px',
  },
}
