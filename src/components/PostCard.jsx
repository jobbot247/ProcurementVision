import { Link } from 'react-router-dom'
import { formatDate } from '../utils/formatDate'

export default function PostCard({ post }) {
  return (
    <article className="card overflow-hidden">
      <img
        src={post.heroImage}
        alt={post.title}
        className="h-56 w-full object-cover"
        onError={(event) => {
          event.currentTarget.src =
            'https://images.unsplash.com/photo-1499750310107-5fef28a66643?auto=format&fit=crop&w=1200&q=80'
        }}
      />
      <div className="space-y-4 p-6">
        <p className="text-sm text-slate-500">{formatDate(post.publishedAt)}</p>
        <h3 className="text-2xl font-bold tracking-tight text-slate-950">{post.title}</h3>
        <p className="leading-7 text-slate-600">{post.excerpt}</p>
        <Link to={`/blog/${post.slug}`} className="text-sm font-semibold text-blue-700">
          Read post →
        </Link>
      </div>
    </article>
  )
}
