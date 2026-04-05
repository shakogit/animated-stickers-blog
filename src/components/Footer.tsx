import Link from 'next/link'

export default function Footer() {
  return (
    <footer style={styles.footer}>
      <div style={styles.container}>
        <div style={styles.brand}>
          <span style={styles.logo}>✨ StickerBlog</span>
          <p style={styles.description}>Your daily source for animated stickers inspiration, tutorials, and trends.</p>
        </div>
        <div style={styles.links}>
          <div style={styles.linkGroup}>
            <h4 style={styles.linkTitle}>Navigation</h4>
            <Link href="/" style={styles.link}>Home</Link>
            <Link href="/gallery" style={styles.link}>Gallery</Link>
            <Link href="/blog" style={styles.link}>Blog</Link>
          </div>
          <div style={styles.linkGroup}>
            <h4 style={styles.linkTitle}>Categories</h4>
            <span style={styles.link}>Trending</span>
            <span style={styles.link}>Tutorials</span>
            <span style={styles.link}>Tools</span>
            <span style={styles.link}>Marketing</span>
          </div>
        </div>
      </div>
      <div style={styles.bottom}>
        <p>© 2026 StickerBlog. All rights reserved.</p>
      </div>
    </footer>
  )
}

const styles: { [key: string]: React.CSSProperties } = {
  footer: {
    background: 'var(--text)',
    color: '#fff',
    marginTop: '60px',
  },
  container: {
    maxWidth: '1200px',
    margin: '0 auto',
    padding: '48px 24px',
    display: 'flex',
    justifyContent: 'space-between',
    flexWrap: 'wrap',
    gap: '40px',
  },
  brand: {
    maxWidth: '300px',
  },
  logo: {
    fontFamily: 'Fredoka, sans-serif',
    fontSize: '24px',
    fontWeight: 700,
    display: 'block',
    marginBottom: '12px',
  },
  description: {
    fontSize: '14px',
    color: '#9ca3af',
    lineHeight: 1.6,
  },
  links: {
    display: 'flex',
    gap: '60px',
  },
  linkGroup: {
    display: 'flex',
    flexDirection: 'column',
    gap: '8px',
  },
  linkTitle: {
    fontFamily: 'Fredoka, sans-serif',
    fontSize: '16px',
    fontWeight: 600,
    marginBottom: '8px',
    color: '#fff',
  },
  link: {
    fontSize: '14px',
    color: '#9ca3af',
    transition: 'color 0.2s',
    cursor: 'pointer',
  },
  bottom: {
    borderTop: '1px solid #374151',
    padding: '20px 24px',
    textAlign: 'center',
    fontSize: '14px',
    color: '#6b7280',
  },
}
