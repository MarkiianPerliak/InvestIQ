import { useState } from 'react';
import { Link } from 'react-router-dom';
import { logout } from '../../features/auth/auth';
import style from './Header.module.css';

type Props = {
  showUser: boolean;
};

export default function Header({ showUser }: Props) {
  const [signOutError, setSignOutError] = useState('');

  const handleSignOut = async () => {
    setSignOutError('');
    try {
      await logout();
    } catch (error) {
      console.error('Failed to sign out:', error);
      setSignOutError('Could not sign out. Please try again.');
    }
  };

  return (
    <header className={style.header}>
      <div className={style.header__inner}>
        <Link className={style.header__logo} to="/" aria-label="InvestIQ home">
          <span className={style.header__mark} aria-hidden="true" />
          <span className={style.header__wordmark}>INVESTIQ</span>
        </Link>

        {showUser && (
          <div className={style.header__options}>
            <span className={style.header__profile} aria-hidden="true">U</span>
            <span className={style.header__username}>User Name</span>
            <span className={style.header__divider} aria-hidden="true" />
            <button
              className={style.header__logout}
              type="button"
              onClick={() => void handleSignOut()}
              aria-label="Вийти"
            >
              <span className={style.header__logout_text}>Вийти</span>
              <svg
                className={style.header__logout_icon}
                viewBox="0 0 20 20"
                aria-hidden="true"
              >
                <path
                  d="M11 3H4v14h7M9 10h8m-3-3 3 3-3 3"
                  fill="none"
                  stroke="currentColor"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="1.5"
                />
              </svg>
            </button>
            {signOutError && <span className={style.header__error} role="alert">{signOutError}</span>}
          </div>
        )}
      </div>
    </header>
  );
}
