"use client";
import { useEffect, useState, use } from 'react';
import { useRouter } from 'next/navigation';

type Comment = {
  id: string;
  content: string;
  createdAt: string;
  author: { name: string };
};

type Post = {
  id: string;
  title: string;
  content: string;
  createdAt: string;
  author: { name: string, id: string };
  comments: Comment[];
};

export default function PostPage({ params }: { params: Promise<{ id: string }> }) {
  const resolvedParams = use(params);
  const [post, setPost] = useState<Post | null>(null);
  const [loading, setLoading] = useState(true);
  const [commentContent, setCommentContent] = useState('');
  const [commenting, setCommenting] = useState(false);
  const router = useRouter();

  useEffect(() => {
    fetch(`/api/posts/${resolvedParams.id}`)
      .then(res => res.json())
      .then(data => {
        if (!data.error) setPost(data);
        setLoading(false);
      });
  }, [resolvedParams.id]);

  const handleAddComment = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!commentContent.trim()) return;
    setCommenting(true);
    try {
      const res = await fetch(`/api/posts/${resolvedParams.id}/comments`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ content: commentContent })
      });
      if (res.ok) {
        const newComment = await res.json();
        setPost(prev => prev ? { ...prev, comments: [...prev.comments, newComment] } : prev);
        setCommentContent('');
      } else if (res.status === 401) {
        router.push('/login');
      }
    } finally {
      setCommenting(false);
    }
  };

  if (loading) return <div style={{ textAlign: 'center' }}>Loading...</div>;
  if (!post) return <div style={{ textAlign: 'center' }}>Post not found</div>;

  return (
    <div className="animate-fade-in" style={{ maxWidth: '800px', margin: '0 auto' }}>
      <article className="glass-panel" style={{ padding: '3rem', marginBottom: '3rem' }}>
        <h1 style={{ fontSize: '2.5rem', marginBottom: '1rem', color: 'var(--text-primary)' }}>{post.title}</h1>
        <div style={{ color: 'var(--text-secondary)', marginBottom: '2rem', fontSize: '0.9rem', borderBottom: '1px solid var(--border-color)', paddingBottom: '1rem' }}>
          By <span style={{ color: 'var(--accent-primary)' }}>{post.author.name}</span> • {new Date(post.createdAt).toLocaleDateString()}
        </div>
        <div style={{ whiteSpace: 'pre-wrap', fontSize: '1.1rem', color: 'var(--text-primary)', lineHeight: '1.8' }}>
          {post.content}
        </div>
      </article>

      <section className="glass-panel" style={{ padding: '2rem' }}>
        <h2 style={{ marginBottom: '1.5rem', fontSize: '1.5rem' }}>Comments ({post.comments.length})</h2>
        
        <form onSubmit={handleAddComment} style={{ marginBottom: '2rem', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <textarea 
            value={commentContent}
            onChange={e => setCommentContent(e.target.value)}
            className="input-base"
            placeholder="Add a comment..."
            rows={3}
            required
            style={{ resize: 'vertical' }}
          />
          <div style={{ alignSelf: 'flex-end' }}>
            <button type="submit" className="btn-primary" disabled={commenting}>
              {commenting ? 'Posting...' : 'Post Comment'}
            </button>
          </div>
        </form>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          {post.comments.map(comment => (
            <div key={comment.id} style={{ padding: '1rem', background: 'rgba(255, 255, 255, 0.03)', borderRadius: 'var(--radius-sm)', border: '1px solid var(--border-color)' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem', fontSize: '0.9rem' }}>
                <span style={{ fontWeight: 'bold', color: 'var(--accent-secondary)' }}>{comment.author.name}</span>
                <span style={{ color: 'var(--text-secondary)' }}>{new Date(comment.createdAt).toLocaleDateString()}</span>
              </div>
              <p style={{ color: 'var(--text-primary)', whiteSpace: 'pre-wrap' }}>{comment.content}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
