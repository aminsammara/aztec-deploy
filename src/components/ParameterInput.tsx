import { Parameter } from '../config/parameters';

interface Props {
  param: Parameter;
  value: string;
  defaultValue: string;
  onChange: (id: string, value: string) => void;
}

export function ParameterInput({ param, value, defaultValue, onChange }: Props) {
  const isModified = value !== defaultValue;

  const inputClasses = `w-full bg-gray-800 border rounded-md px-3 py-1.5 text-sm font-mono focus:outline-none focus:ring-2 focus:ring-indigo-500 ${
    isModified
      ? 'border-yellow-500 text-yellow-200'
      : 'border-gray-700 text-gray-100'
  }`;

  const renderInput = () => {
    switch (param.type) {
      case 'bool':
        return (
          <select
            value={value}
            onChange={(e) => onChange(param.id, e.target.value)}
            className={inputClasses}
          >
            <option value="true">true</option>
            <option value="false">false</option>
          </select>
        );
      case 'select':
        return (
          <select
            value={value}
            onChange={(e) => onChange(param.id, e.target.value)}
            className={inputClasses}
          >
            {param.options?.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        );
      case 'password':
        return (
          <input
            type="password"
            value={value}
            onChange={(e) => onChange(param.id, e.target.value)}
            placeholder={param.description}
            className={inputClasses}
          />
        );
      default:
        return (
          <input
            type="text"
            value={value}
            onChange={(e) => onChange(param.id, e.target.value)}
            placeholder={defaultValue || param.description}
            className={inputClasses}
          />
        );
    }
  };

  return (
    <div className="grid grid-cols-[1fr_auto_1fr] gap-3 items-center py-1.5">
      <div className="flex items-center gap-2 min-w-0">
        <span className="text-sm text-gray-200 truncate">{param.label}</span>
        {param.source === 'source' && (
          <span className="flex-shrink-0 text-[10px] px-1.5 py-0.5 rounded bg-orange-900/50 text-orange-300 border border-orange-700/50">
            source edit
          </span>
        )}
        {param.source === 'env' && param.envVar && (
          <span className="flex-shrink-0 text-[10px] px-1.5 py-0.5 rounded bg-blue-900/50 text-blue-300 border border-blue-700/50">
            env
          </span>
        )}
      </div>
      <div className="text-gray-600 text-xs">=</div>
      <div>{renderInput()}</div>
    </div>
  );
}
