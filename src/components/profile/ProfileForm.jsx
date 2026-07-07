import { useState } from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { FaPen, FaMedal } from 'react-icons/fa'
import { updateProfile } from '../../redux/authSlice'

// Form for updating the avatar, first name, last name and bio.
// Email is immutable (read-only field).
export default function ProfileForm() {
  const dispatch = useDispatch()
  const user = useSelector((state) => state.auth.user)

  const [firstName, setFirstName] = useState(user?.firstName || '')
  const [lastName, setLastName] = useState(user?.lastName || '')
  const [bio, setBio] = useState(user?.bio || '')
  const [avatarUrl, setAvatarUrl] = useState(user?.avatarUrl || '')
  const [saved, setSaved] = useState(false)

  // Hint 1: uploaded files can be accessed via event.target.files (an array-like),
  // so we must select the first file.
  // Hint 2: URL.createObjectURL() lets us preview the uploaded image.
  const handleAvatarChange = (event) => {
    const file = event.target.files[0]
    if (file) {
      setAvatarUrl(URL.createObjectURL(file))
    }
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    dispatch(updateProfile({ firstName, lastName, bio, avatarUrl }))
    setSaved(true)
    setTimeout(() => setSaved(false), 2000)
  }

  const inputClass =
    'w-full rounded-lg border border-gray-400 bg-white px-3 py-2 text-black outline-none focus:border-indigo-600 focus:ring-1 focus:ring-indigo-600'

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-xl bg-nav-light p-6 shadow dark:bg-nav-dark"
    >
      {/* Avatar preview + edit icon (file input) + rank */}
      <div className="mb-6 flex items-center gap-5">
        <div className="relative">
          <img
            src={avatarUrl}
            alt="avatar preview"
            className="h-24 w-24 rounded-full border-4 border-indigo-500 object-cover"
          />
          <label
            htmlFor="avatar-input"
            className="absolute bottom-0 right-0 cursor-pointer rounded-full bg-indigo-600 p-2 text-white shadow transition hover:bg-indigo-700"
            title="Change avatar"
          >
            <FaPen className="text-xs" />
          </label>
          <input
            id="avatar-input"
            type="file"
            accept="image/*"
            className="hidden"
            onChange={handleAvatarChange}
          />
        </div>
        <div>
          <p className="text-xl font-bold">
            {firstName} {lastName}
          </p>
          <p className="flex items-center gap-1.5 text-sm">
            <FaMedal className="text-yellow-400" />
            Rank: <span className="font-semibold">#{user?.rank}</span>
          </p>
        </div>
      </div>

      <div className="mb-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label className="mb-1 block text-sm font-medium">First name</label>
          <input
            type="text"
            value={firstName}
            onChange={(e) => setFirstName(e.target.value)}
            className={inputClass}
          />
        </div>
        <div>
          <label className="mb-1 block text-sm font-medium">Last name</label>
          <input
            type="text"
            value={lastName}
            onChange={(e) => setLastName(e.target.value)}
            className={inputClass}
          />
        </div>
      </div>

      <div className="mb-4">
        <label className="mb-1 block text-sm font-medium">Email (cannot be changed)</label>
        <input
          type="email"
          value={user?.email || ''}
          readOnly
          className={`${inputClass} cursor-not-allowed bg-gray-200 text-gray-500`}
        />
      </div>

      <div className="mb-6">
        <label className="mb-1 block text-sm font-medium">About</label>
        <textarea
          rows={4}
          value={bio}
          onChange={(e) => setBio(e.target.value)}
          placeholder="Tell us a bit about yourself..."
          className={inputClass}
        />
      </div>

      <button
        type="submit"
        className="rounded-lg bg-indigo-600 px-6 py-2 font-semibold text-white transition hover:bg-indigo-700"
      >
        Save changes
      </button>
      {saved && <span className="ml-3 text-sm font-medium text-green-500">Saved! ✓</span>}
    </form>
  )
}
