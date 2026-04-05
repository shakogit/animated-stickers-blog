import Link from 'next/link'

export default function Navbar() {
  return (
    <nav style={styles.nav}>
      <div style={styles.container}>
        <Link href="/" style={styles.logo}>
          <span style={styles.logoIcon}>✨</span>
          <span style={styles.logoText}>StickerBlog</span>
        </Link>
        <div style={styles.links}>
          <Link href="/" style={styles.link}>Home</Link>
          <Link href="/gallery" style={styles.link}>Gallery</Link>
          <Link href="/blog" style={styles.link}>Blog</Link>
        </div>
      </div>
    </nav>
  )
}

const styles: { [key: string]: React.CSSProperties } = {
  nav: {
    position: 'sticky',
    top: 0,
    zIndex: 100,
    background: 'rgba(255, 255, 255, 0.9)',
    backdropFilter: 'blur(10px)',
    borderBottom: '1px solid var(--border)',
    boxShadow: '0 2px 10px rgba(0,0,0,0.05)',
  },
  container: {
    maxWidth: '1200px',
    margin: '0 auto',
    padding: '16px 24px',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  logo: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    fontFamily: 'Fredoka, sans-serif',
    fontSize: '24px',
    fontWeight: 700,
    color: 'var(--primary)',
  },
  logoIcon: {
    fontSize: '28px',
  },
  logoText: {
    background: 'linear-gradient(135deg, var(--primary), var(--accent))',
    WebkitBackgroundClip: 'text',
    WebkitTextFillColor: 'transparent',
  },
  links: {
    display: 'flex',
    gap: '32px',
  },
  link: {
    fontFamily: 'Nunito, sans-serif',
    fontWeight: 600,
    fontSize: '16px',
    color: 'var(--text-muted)',
    transition: 'color 0.2s',
  },
}
