import type { TimeFilter } from '../models/types';

interface FilterChipsProps {
  value: TimeFilter;
  onChange: (next: TimeFilter) => void;
}

const presets: TimeFilter['preset'][] = ['30d', '90d', '1y', 'all', 'custom'];

export const FilterChips = ({ value, onChange }: FilterChipsProps) => (
  <div className="chip-row">
    {presets.map((preset) => (
      <button
        key={preset}
        className={`chip ${value.preset === preset ? 'chip-active' : ''}`}
        onClick={() => onChange({ preset, from: value.from, to: value.to })}
      >
        {preset === '30d' ? '30 days' : preset === '90d' ? '90 days' : preset === '1y' ? '1 year' : preset === 'all' ? 'All time' : 'Custom'}
      </button>
    ))}
    {value.preset === 'custom' && (
      <>
        <input type="date" value={value.from ?? ''} onChange={(event) => onChange({ ...value, from: event.target.value })} />
        <input type="date" value={value.to ?? ''} onChange={(event) => onChange({ ...value, to: event.target.value })} />
      </>
    )}
  </div>
);
