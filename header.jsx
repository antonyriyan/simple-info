import { Link } from 'react-router-dom'
import { useTheme } from '../context/ThemeContext'

function Header() {
  const { theme, toggleTheme } = useTheme()

  return (
    <header className="header">
      <div className="header__content">
        <Link to="/">
          <h1>CountryPeek</h1>
        </Link>

        <nav className="header__nav">
          <button
            className="theme-toggle"
            onClick={toggleTheme}
          >
            {theme === 'light' ? 'Dark Mode' : 'Light Mode'}
          </button>
        </nav>
      </div>
    </header>
  )
}

export default Header