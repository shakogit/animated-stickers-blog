import Link from 'next/link'
import { blogPosts } from '@/data/posts'
import { notFound } from 'next/navigation'

export function generateStaticParams() {
  return blogPosts.map((post) => ({
    id: post.id.toString(),
  }))
}

export default function BlogPostPage({ params }: { params: { id: string } }) {
  const post = blogPosts.find((p) => p.id === parseInt(params.id))

  if (!post) {
    notFound()
  }

  return (
    <>
      <article style={styles.article}>
        <div style={styles.hero}>
          <span style={styles.category}>{post.category}</span>
          <div style={styles.heroImage}>
            <span style={styles.emoji}>{post.image}</span>
          </div>
        </div>

        <div style={styles.content}>
          <h1 style={styles.title}>{post.title}</h1>

          <div style={styles.meta}>
            <span style={styles.author}>{post.author}</span>
            <span style={styles.dot}>•</span>
            <span>{post.date}</span>
            <span style={styles.dot}>•</span>
            <span>{post.readTime}</span>
          </div>

          <p style={styles.excerpt}>{post.excerpt}</p>

          <div style={styles.body}>
            {post.content.split('\n\n').map((paragraph, index) => (
              <p key={index} style={styles.paragraph}>
                {paragraph}
              </p>
            ))}
          </div>

          <Link href="/blog" style={styles.backLink}>
            ← Back to Blog
          </Link>
        </div>
      </article>
    </>
  )
}

const styles: { [key: string]: React.CSSProperties } = {
  article: {
    maxWidth: '800px',
    margin: '0 auto',
  },
  hero: {
    position: 'relative',
    height: '300px',
    borderRadius: 'var(--radius)',
    overflow: 'hidden',
    marginBottom: '40px',
  },
  category: {
    position: 'absolute',
    top: '20px',
    left: '20px',
    background: 'rgba(255,255,255,0.9)',
    padding: '6px 16px',
    borderRadius: '20px',
    fontSize: '14px',
    fontWeight: 600,
    color: 'var(--primary)',
    zIndex: 1,
  },
  heroImage: {
    width: '100%',
    height: '100%',
    background: 'linear-gradient(135deg, var(--primary-light), var(--accent))',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  },
  emoji: {
    fontSize: '100px',
    animation: 'float 3s ease-in-out infinite',
  },
  content: {
    padding: '0 24px 60px',
  },
  title: {
    fontSize: '36px',
    fontWeight: 700,
    marginBottom: '16px',
    fontFamily: 'Fredoka, sans-serif',
    lineHeight: 1.3,
  },
  meta: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    fontSize: '14px',
    color: 'var(--text-muted)',
    marginBottom: '24px',
  },
  author: {
    fontWeight: 600,
    color: 'var(--primary)',
  },
  dot: {
    fontSize: '10px',
  },
  excerpt: {
    fontSize: '18px',
    color: 'var(--text-muted)',
    fontStyle: 'italic',
    marginBottom: '32px',
    padding: '20px',
    background: 'var(--bg)',
    borderRadius: '12px',
    borderLeft: '4px solid var(--primary)',
  },
  body: {
    marginBottom: '40px',
  },
  paragraph: {
    fontSize: '16px',
    lineHeight: 1.8,
    marginBottom: '20px',
    color: 'var(--text)',
  },
  backLink: {
    display: 'inline-block',
    color: 'var(--primary)',
    fontWeight: 600,
    fontSize: '16px',
    transition: 'color 0.2s',
  },
}
