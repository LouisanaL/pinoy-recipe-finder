export default function SearchBar({ value, onChange }) {
return (
<input
type="text"
placeholder="Search recipes by name…"
value={value}
onChange={(e) => onChange(e.target.value)}
className="w-full rounded-2xl border px-4 py-3"
/>
);
}