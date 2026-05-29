import clsx from 'clsx';

type FilterTabItem = {
  value: string;
  label: string;
};

type FilterTabsProps = {
  items: FilterTabItem[];
  active: string;
  onChange: (value: string) => void;
};

export default function FilterTabs({ items, active, onChange }: FilterTabsProps) {
  return (
    <div className="flex flex-wrap gap-3">
      {items.map((item) => (
        <button
          key={item.value}
          type="button"
          onClick={() => onChange(item.value)}
          className={clsx(
            'rounded-full px-4 py-2.5 text-sm font-semibold transition-all duration-200',
            active === item.value
              ? 'bg-ink-950 text-white shadow-glow'
              : 'border border-black/8 bg-white text-ink-700 hover:border-sand-300 hover:text-sand-500',
          )}
          aria-pressed={active === item.value}
        >
          {item.label}
        </button>
      ))}
    </div>
  );
}
