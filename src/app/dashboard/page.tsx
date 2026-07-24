"use client";
import { useEffect, useState } from 'react';
import Link from 'next/link';

type Post = {
  id: string;
  title: string;
  createdAt: string;
  _count: { comments: number };
};

export default function DashboardPage() {
  const [posts, setPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchPosts = () => {
    fetch('/api/user/posts')
      .then(res => res.json())
      .then(data => {
        if (!data.error) setPosts(data);
        setLoading(false);
      });
  };

  useEffect(() => {
    fetchPosts();
  }, []);

  const handleDelete = async (id: string) => {
    if (confirm('Are you sure you want to delete this post?')) {
      await fetch(`/api/posts/${id}`, { method: 'DELETE' });
      fetchPosts();
    }
  };

  return (
    <div className="animate-fade-in">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
        <h1>Your Dashboard</h1>
        <Link href="/posts/create" className="btn-primary">
          Write New Post
        </Link>
      </div>

      {loading ? (
        <div style={{ textAlign: 'center' }}>Loading...</div>
      ) : posts.length === 0 ? (
        <div className="glass-panel" style={{ padding: '3rem', textAlign: 'center' }}>
          <p style={{ color: 'var(--text-secondary)', marginBottom: '1rem' }}>You haven't published any posts yet.</p>
          <Link href="/posts/create" className="btn-primary" style={{ display: 'inline-block' }}>Start Writing</Link>
        </div>
      ) : (
        <div style={{ display: 'grid', gap: '1.5rem' }}>
          {posts.map(post => (
            <div key={post.id} className="glass-panel" style={{ padding: '1.5rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div>
                <h3 style={{ fontSize: '1.2rem', marginBottom: '0.5rem' }}>
                  <Link href={`/posts/${post.id}`} style={{ color: 'var(--text-primary)' }}>{post.title}</Link>
                </h3>
                <div style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
                  Published on {new Date(post.createdAt).toLocaleDateString()} • {post._count.comments} Comments
                </div>
              </div>
              <div style={{ display: 'flex', gap: '1rem' }}>
                <Link href={`/posts/${post.id}/edit`} className="btn-primary" style={{ background: 'var(--bg-secondary)', color: 'var(--text-primary)', boxShadow: 'none' }}>
                  Edit
                </Link>
                <button onClick={() => handleDelete(post.id)} className="btn-primary" style={{ background: 'var(--error)', boxShadow: 'none' }}>
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
