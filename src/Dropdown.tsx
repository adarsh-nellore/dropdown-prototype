import { useEffect, useRef, useState } from 'react';
import { ChevronDown } from 'lucide-react';

type Item = { id: string; label: string };

const items: Item[] = [
  { id: 'recent', label: 'Recently added' },
  { id: 'popular', label: 'Most popular' },
  { id: 'alpha', label: 'Alphabetical' },
];

const customOrder: Item = { id: 'custom', label: 'Custom order' };

export function Dropdown() {
  const [open, setOpen] = useState(false);
  const [selected, setSelected] = useState<Item>(items[0]);
  const wrapperRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onMouseDown = (e: MouseEvent) => {
      if (!wrapperRef.current?.contains(e.target as Node)) setOpen(false);
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    document.addEventListener('mousedown', onMouseDown);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('mousedown', onMouseDown);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [open]);

  const handleSelect = (item: Item) => {
    setSelected(item);
    setOpen(false);
  };

  return (
    <div ref={wrapperRef} className="relative inline-flex flex-col items-start">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        className="inline-flex items-center gap-2 border-0 bg-transparent py-1.5 cursor-pointer text-default-font hover:text-neutral-700"
      >
        <span className="text-body font-body">{selected.label}</span>
        <ChevronDown
          className={`h-4 w-4 text-subtext-color transition-transform duration-150 ${
            open ? 'rotate-180' : ''
          }`}
        />
      </button>

      {open && (
        <div className="absolute left-0 top-full z-50 mt-2 flex min-w-[176px] flex-col items-start rounded-md border border-solid border-neutral-border bg-default-background py-1 shadow-overlay">
          {items.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => handleSelect(item)}
              className="flex h-9 w-full flex-none cursor-pointer items-center border-0 bg-transparent px-3 text-left hover:bg-neutral-50"
            >
              <span className="text-body font-body text-default-font">
                {item.label}
              </span>
            </button>
          ))}
          <div className="my-1 h-px w-full flex-none bg-neutral-border" />
          <button
            type="button"
            onClick={() => handleSelect(customOrder)}
            className="flex h-9 w-full flex-none cursor-pointer items-center border-0 bg-transparent px-3 text-left hover:bg-neutral-50"
          >
            <span className="text-body font-body text-default-font">
              {customOrder.label}
            </span>
          </button>
        </div>
      )}
    </div>
  );
}
