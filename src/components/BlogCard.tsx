import Link from 'next/link'
import { blogPosts } from '@/data/posts'

export default function BlogCard({ post }: { post: typeof blogPosts[0] }) {
  return (
    <Link href={`/blog/${post.id}`} style={styles.card}>
      <div style={styles.imageContainer}>
        <div style={styles.image}>
          <span style={styles.emoji}>{post.image}</span>
        </div>
        <span style={styles.category}>{post.category}</span>
      </div>
      <div style={styles.content}>
        <h3 style={styles.title}>{post.title}</h3>
        <p style={styles.excerpt}>{post.excerpt}</p>
        <div style={styles.meta}>
          <span>{post.author}</span>
          <span style={styles.dot}>•</span>
          <span>{post.readTime}</span>
        </div>
      </div>
    </Link>
  )
}

const styles: { [key: string]: React.CSSProperties } = {
  card: {
    background: 'var(--bg-card)',
    borderRadius: 'var(--radius)',
    overflow: 'hidden',
    boxShadow: 'var(--shadow)',
    transition: 'all 0.3s ease',
    display: 'flex',
    flexDirection: 'column',
  },
  imageContainer: {
    position: 'relative',
    height: '180px',
    overflow: 'hidden',
  },
  image: {
    width: '100%',
    height: '100%',
    background: 'linear-gradient(135deg, var(--primary-light), var(--accent))',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  },
  emoji: {
    fontSize: '64px',
    animation: 'float 3s ease-in-out infinite',
  },
  category: {
    position: 'absolute',
    top: '12px',
    right: '12px',
    background: 'rgba(255,255,255,0.9)',
    padding: '4px 12px',
    borderRadius: '20px',
    fontSize: '12px',
    fontWeight: 600,
    color: 'var(--primary)',
  },
  content: {
    padding: '20px',
    flex: 1,
    display: 'flex',
    flexDirection: 'column',
  },
  title: {
    fontSize: '18px',
    fontWeight: 700,
    marginBottom: '8px',
    color: 'var(--text)',
    fontFamily: 'Fredoka, sans-serif',
  },
  excerpt: {
    fontSize: '14px',
    color: 'var(--text-muted)',
    marginBottom: '16px',
    flex: 1,
  },
  meta: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    fontSize: '13px',
    color: 'var(--text-muted)',
  },
  dot: {
    fontSize: '10px',
  },
}
