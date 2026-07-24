"use client";
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import styles from './Navbar.module.css';

export default function Navbar() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const router = useRouter();

  useEffect(() => {
    // Check if user is logged in via an API call
    const checkAuth = async () => {
      try {
        const res = await fetch('/api/auth/me');
        if (res.ok) setIsLoggedIn(true);
      } catch (e) {
        setIsLoggedIn(false);
      }
    };
    checkAuth();
  }, []);

  const handleLogout = async () => {
    await fetch('/api/auth/logout', { method: 'POST' });
    setIsLoggedIn(false);
    router.push('/');
    router.refresh();
  };

  return (
    <nav className={styles.navbar}>
      <Link href="/" className={styles.logo}>
        NexusBlog
      </Link>
      <div className={styles.links}>
        <Link href="/" className={styles.link}>Home</Link>
        {isLoggedIn ? (
          <>
            <Link href="/dashboard" className={styles.link}>Dashboard</Link>
            <Link href="/posts/create" className={styles.link}>Write</Link>
            <button onClick={handleLogout} className="btn-primary" style={{ padding: '8px 16px', fontSize: '0.9rem' }}>
              Logout
            </button>
          </>
        ) : (
          <>
            <Link href="/login" className={styles.link}>Login</Link>
            <Link href="/register" className="btn-primary" style={{ padding: '8px 16px', fontSize: '0.9rem' }}>
              Register
            </Link>
          </>
        )}
      </div>
    </nav>
  );
}
