import { useState, useMemo } from 'react';
import { Network, NETWORK_DEFAULTS, REGISTRY_ADDRESSES } from './config/defaults';
import {
  CATEGORY_ORDER,
  Category,
  getParametersByCategory,
} from './config/parameters';
import { NetworkSelector } from './components/NetworkSelector';
import { CredentialsSection } from './components/CredentialsSection';
import { ParameterSection } from './components/ParameterSection';
import { ScriptOutput } from './components/ScriptOutput';
import { generateScript } from './lib/generateScript';

export default function App() {
  const [network, setNetwork] = useState<Network>('testnet');
  const [registryAddress, setRegistryAddress] = useState(REGISTRY_ADDRESSES.testnet);
  const [values, setValues] = useState<Record<string, string>>(() => ({
    ...NETWORK_DEFAULTS.testnet,
  }));

  const defaults = NETWORK_DEFAULTS[network];

  const handleNetworkChange = (net: Network) => {
    setNetwork(net);
    setRegistryAddress(REGISTRY_ADDRESSES[net]);
    setValues({ ...NETWORK_DEFAULTS[net] });
  };

  const handleParamChange = (id: string, value: string) => {
    setValues((prev) => ({ ...prev, [id]: value }));
  };

  const script = useMemo(
    () => generateScript({ values, defaults, registryAddress }),
    [values, defaults, registryAddress],
  );

  const credentialParams = getParametersByCategory('credentials');
  const sectionCategories = CATEGORY_ORDER.filter(
    (c) => c !== 'credentials' && c !== 'network',
  );

  return (
    <div className="min-h-screen bg-gray-950">
      <div className="max-w-4xl mx-auto px-4 py-8 space-y-6">
        {/* Header */}
        <div>
          <h1 className="text-2xl font-bold text-gray-100">
            Aztec Rollup Deploy Configuration
          </h1>
          <p className="text-sm text-gray-500 mt-1">
            Configure deployment parameters and generate a self-contained deploy script.
          </p>
        </div>

        {/* Network & Registry */}
        <div className="border border-gray-800 rounded-lg p-4 bg-gray-900/30">
          <NetworkSelector
            network={network}
            registryAddress={registryAddress}
            onNetworkChange={handleNetworkChange}
            onRegistryChange={setRegistryAddress}
          />
        </div>

        {/* Credentials */}
        <div className="border border-gray-800 rounded-lg p-4 bg-gray-900/30">
          <h2 className="text-sm font-medium text-gray-300 mb-3">Credentials</h2>
          <CredentialsSection
            params={credentialParams}
            values={values}
            defaults={defaults}
            onChange={handleParamChange}
          />
        </div>

        {/* Parameter Sections */}
        <div className="space-y-2">
          {sectionCategories.map((category: Category) => (
            <ParameterSection
              key={category}
              category={category}
              params={getParametersByCategory(category)}
              values={values}
              defaults={defaults}
              onChange={handleParamChange}
            />
          ))}
        </div>

        {/* Script Output */}
        <ScriptOutput script={script} />
      </div>
    </div>
  );
}
