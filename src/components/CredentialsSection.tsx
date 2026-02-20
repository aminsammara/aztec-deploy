import { Parameter } from '../config/parameters';
import { ParameterInput } from './ParameterInput';

interface Props {
  params: Parameter[];
  values: Record<string, string>;
  defaults: Record<string, string>;
  onChange: (id: string, value: string) => void;
}

export function CredentialsSection({ params, values, defaults, onChange }: Props) {
  return (
    <div className="space-y-1">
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
  );
}
