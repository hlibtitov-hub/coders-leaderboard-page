// Generic dropdown component used for the workspace configuration options
// (programming language and editor font size).
export default function DropDown({ label, value, options, onChange }) {
  return (
    <label className="flex items-center gap-2 text-sm">
      <span className="font-medium">{label}:</span>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="rounded-lg border border-gray-400/50 bg-white px-2 py-1 text-black outline-none focus:border-indigo-500"
      >
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </label>
  )
}
