import { useState, useRef, useEffect } from 'react'
import { Link, NavLink, useNavigate } from 'react-router-dom'
import { useSelector, useDispatch } from 'react-redux'
import { FaSun, FaMoon } from 'react-icons/fa'
import { signOut } from '../redux/authSlice'
import { toggleTheme } from '../redux/themeSlice'

export default function Navbar() {
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const user = useSelector((state) => state.auth.user)
  const theme = useSelector((state) => state.theme.mode)

  const [dropdownOpen, setDropdownOpen] = useState(false)
  const dropdownRef = useRef(null)

  // Close the profile dropdown when clicking outside of it
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setDropdownOpen(false)
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  const handleSignOut = () => {
    dispatch(signOut())
    navigate('/signin')
  }

  const linkClass = ({ isActive }) =>
    `font-medium transition hover:text-indigo-500 ${isActive ? 'text-indigo-500' : ''}`

  return (
    <nav className="flex items-center justify-between bg-nav-light px-6 py-3 shadow dark:bg-nav-dark">
      {/* Left side: logo + links */}
      <div className="flex items-center gap-8">
        <Link to="/" className="text-xl font-bold">
          &lt;/&gt; Coders
        </Link>
        <NavLink to="/challenges" className={linkClass}>
          Challenges
        </NavLink>
        <NavLink to="/leaderboard" className={linkClass}>
          Leaderboard
        </NavLink>
      </div>

      {/* Right side: theme toggle + profile */}
      <div className="flex items-center gap-4">
        <button
          onClick={() => dispatch(toggleTheme())}
          className="rounded-full p-2 transition hover:bg-black/10 dark:hover:bg-white/10"
          title="Toggle theme"
          aria-label="Toggle theme"
        >
          {theme === 'dark' ? <FaSun className="text-yellow-400" /> : <FaMoon />}
        </button>

        <div className="relative" ref={dropdownRef}>
          <button
            onClick={() => setDropdownOpen((open) => !open)}
            className="flex items-center gap-2"
          >
            <img
              src={user?.avatarUrl}
              alt="avatar"
              className="h-9 w-9 rounded-full border-2 border-indigo-500 object-cover"
            />
            <span className="hidden font-medium sm:block">
              {user?.firstName} {user?.lastName}
            </span>
          </button>

          {dropdownOpen && (
            <div className="absolute right-0 z-20 mt-2 w-44 overflow-hidden rounded-lg bg-white shadow-lg dark:bg-nav-dark dark:shadow-black/40">
              <Link
                to="/profile"
                onClick={() => setDropdownOpen(false)}
                className="block px-4 py-2 text-black transition hover:bg-gray-100 dark:text-white dark:hover:bg-white/10"
              >
                Profile
              </Link>
              <button
                onClick={handleSignOut}
                className="block w-full px-4 py-2 text-left text-red-500 transition hover:bg-gray-100 dark:hover:bg-white/10"
              >
                Sign out
              </button>
            </div>
          )}
        </div>
      </div>
    </nav>
  )
}
