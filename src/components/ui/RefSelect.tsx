import { useRefOptions } from '../../hooks/useRefOptions';

interface RefSelectProps {
  refResource?: string;
  value: string;
  onChange: (value: string) => void;
  required?: boolean;
  className?: string;
}

export function RefSelect({
  refResource,
  value,
  onChange,
  required,
  className,
}: RefSelectProps) {
  const { options, loading } = useRefOptions(refResource);

  return (
    <select
      value={value}
      onChange={(e) => onChange(e.target.value)}
      required={required}
      className={className}
    >
      <option value="">{loading ? 'Loading...' : 'Select...'}</option>
      {options.map((opt) => (
        <option key={opt.value} value={opt.value}>
          {opt.label}
        </option>
      ))}
      {value && !options.find((o) => o.value === value) && (
        <option value={value}>{value.slice(0, 8)}... (current)</option>
      )}
    </select>
  );
}
