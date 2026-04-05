import BlogCard from '@/components/BlogCard'
import { blogPosts } from '@/data/posts'

export default function BlogPage() {
  return (
    <>
      <section style={styles.hero}>
        <h1 style={styles.title}>Blog</h1>
        <p style={styles.subtitle}>Latest news, tutorials, and insights about animated stickers</p>
      </section>

      <section style={styles.postsSection}>
        <div style={styles.postsGrid}>
          {blogPosts.map((post) => (
            <BlogCard key={post.id} post={post} />
          ))}
        </div>
      </section>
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
  postsSection: {
    maxWidth: '1200px',
    margin: '0 auto',
    padding: '60px 24px',
  },
  postsGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))',
    gap: '24px',
  },
}
