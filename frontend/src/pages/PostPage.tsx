import { useEffect, useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import axios from '../api/axiosInstance'

interface Post {
  id: string
  title: string
  content: string
  author: {
    id: string
    name: string
  }
  createdAt: string
}

export default function PostPage() {
  const { id } = useParams<{ id: string }>()
  const [post, setPost] = useState<Post | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    if (id) {
      fetchPost()
    }
  }, [id])

  const fetchPost = async () => {
    try {
      const response = await axios.get(`/posts/${id}`)
      setPost(response.data)
    } catch (err) {
      setError('Failed to fetch post')
      console.error(err)
    } finally {
      setLoading(false)
    }
  }

  if (loading) return <div className="container page">Loading...</div>
  if (error) return <div className="container page error">{error}</div>
  if (!post) return <div className="container page">Post not found</div>

  return (
    <div className="container page">
      <Link to="/" className="back-link">← Back to posts</Link>
      <article>
        <h1>{post.title}</h1>
        <p className="meta">
          By <strong>{post.author.name}</strong> • {new Date(post.createdAt).toLocaleDateString()}
        </p>
        <div className="content">
          {post.content}
        </div>
      </article>
    </div>
  )
}
