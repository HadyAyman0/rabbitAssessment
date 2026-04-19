import { Search } from "lucide-react";

interface SearchFilterProps {
  placeholder: string;
  value: string;
  onChange: (value: string) => void;
}

export function SearchFilter({ placeholder, value, onChange }: SearchFilterProps) {
  return (
    <div className="relative">
      <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--text-muted)]" />
      <input
        type="text"
        placeholder={placeholder}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="pl-8 pr-3 py-1.5 text-sm rounded border border-[var(--border)] bg-[var(--surface)] text-[var(--text)] placeholder:text-[var(--text-muted)] focus:outline-none focus:ring-1 focus:ring-[var(--accent)] w-48"
      />
    </div>
  );
}
