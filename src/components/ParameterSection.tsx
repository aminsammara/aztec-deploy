import { useState } from 'react';
import { Parameter, CATEGORY_LABELS, Category } from '../config/parameters';
import { ParameterInput } from './ParameterInput';

interface Props {
  category: Category;
  params: Parameter[];
  values: Record<string, string>;
  defaults: Record<string, string>;
  onChange: (id: string, value: string) => void;
  defaultOpen?: boolean;
}

export function ParameterSection({
  category,
  params,
  values,
  defaults,
  onChange,
  defaultOpen = false,
}: Props) {
  const [open, setOpen] = useState(defaultOpen);

  const modifiedCount = params.filter(
    (p) => (values[p.id] ?? '') !== (defaults[p.id] ?? ''),
  ).length;

  const hasSourceEdits = params.some((p) => p.source === 'source');

  return (
    <div className="border border-gray-800 rounded-lg overflow-hidden">
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between px-4 py-3 bg-gray-900/50 hover:bg-gray-900 transition-colors text-left"
      >
        <div className="flex items-center gap-2">
          <span className="text-gray-500 text-sm">{open ? '▼' : '▶'}</span>
          <span className="text-sm font-medium text-gray-200">
            {CATEGORY_LABELS[category]}
          </span>
          {hasSourceEdits && (
            <span className="text-[10px] px-1.5 py-0.5 rounded bg-orange-900/50 text-orange-300 border border-orange-700/50">
              has source edits
            </span>
          )}
        </div>
        <div className="flex items-center gap-2">
          {modifiedCount > 0 && (
            <span className="text-[10px] px-1.5 py-0.5 rounded bg-yellow-900/50 text-yellow-300 border border-yellow-700/50">
              {modifiedCount} modified
            </span>
          )}
          <span className="text-xs text-gray-500">{params.length} params</span>
        </div>
      </button>
      {open && (
        <div className="px-4 py-2 border-t border-gray-800">
          {params.map((param) => (
            <ParameterInput
              key={param.id}
              param={param}
              value={values[param.id] ?? ''}
              defaultValue={defaults[param.id] ?? ''}
              onChange={onChange}
            />
          ))}
        </div>
      )}
    </div>
  );
}
