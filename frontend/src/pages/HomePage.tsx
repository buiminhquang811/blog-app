import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import axios from '../api/axiosInstance'

interface Post {
  id: string
  title: string
  excerpt: string
  author: {
    name: string
  }
  createdAt: string
}

export default function HomePage() {
  const [posts, setPosts] = useState<Post[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    fetchPosts()
  }, [])

  const fetchPosts = async () => {
    try {
      const response = await axios.get('/posts')
      const data = response.data
      setPosts(Array.isArray(data) ? data : data.posts ?? data.data ?? [])
    } catch (err) {
      setError('Failed to fetch posts')
      console.error(err)
    } finally {
      setLoading(false)
    }
  }

  if (loading) return <div className="container page">Loading...</div>
  if (error) return <div className="container page error">{error}</div>

  return (
    <div className="container page">
      <h1>Latest Posts</h1>
      {posts.length === 0 ? (
        <p>No posts yet</p>
      ) : (
        <div className="posts-list">
          {posts.map((post) => (
            <article key={post.id} className="post-card">
              <h2>
                <Link to={`/posts/${post.id}`}>{post.title}</Link>
              </h2>
              <p className="excerpt">{post.excerpt}</p>
              <footer>
                <small>By {post.author.name} • {new Date(post.createdAt).toLocaleDateString()}</small>
              </footer>
            </article>
          ))}
        </div>
      )}
    </div>
  )
}
