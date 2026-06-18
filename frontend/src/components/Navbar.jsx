import React from 'react';
import { Building2, LogOut } from 'lucide-react';
import authService from '../services/auth';
import styles from './Navbar.module.css';

export default function Navbar({ user }) {
  // Extract the first letter for a clean, dynamic avatar
  const initial = user?.username ? user.username.charAt(0) : 'U';

  // Format the role so "SUPERADMIN" becomes "Superadmin"
  const formattedRole = user?.role ? user.role.toLowerCase() : 'Student';

  return (
    <header className={styles.navbar}>

      {/* Brand Identity */}
      <div className={styles.brandSection}>
        <div className={styles.logoIcon}>
          <Building2 size={24} />
        </div>
        <h1 className={styles.brandName}>Soteria Housing</h1>
        <span className={styles.brandBadge}>Portal</span>
      </div>

      {/* User Actions */}
      <div className={styles.userControls}>
        <div className={styles.userInfo}>
          <div className={styles.avatar}>{initial}</div>
          <div className={styles.userDetails}>
            <span className={styles.username}>{user?.username || 'Guest User'}</span>
            <span className={styles.userRole}>{formattedRole}</span>
          </div>
        </div>

        <button
          className={styles.logoutBtn}
          onClick={authService.logout}
          title="Sign Out"
        >
          <LogOut size={18} />
          <span>Logout</span>
        </button>
      </div>

    </header>
  );
}