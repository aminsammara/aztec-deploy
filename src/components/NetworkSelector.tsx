import { Network, REGISTRY_ADDRESSES } from '../config/defaults';

interface Props {
  network: Network;
  registryAddress: string;
  onNetworkChange: (network: Network) => void;
  onRegistryChange: (address: string) => void;
}

export function NetworkSelector({
  network,
  registryAddress,
  onNetworkChange,
  onRegistryChange,
}: Props) {
  return (
    <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-end">
      <div className="flex-shrink-0">
        <label className="block text-sm font-medium text-gray-400 mb-1">
          Network
        </label>
        <select
          value={network}
          onChange={(e) => onNetworkChange(e.target.value as Network)}
          className="bg-gray-800 border border-gray-700 rounded-md px-3 py-2 text-sm text-gray-100 focus:outline-none focus:ring-2 focus:ring-indigo-500"
        >
          <option value="testnet">Testnet (Sepolia)</option>
          <option value="mainnet">Mainnet</option>
        </select>
      </div>
      <div className="flex-1 w-full">
        <label className="block text-sm font-medium text-gray-400 mb-1">
          Registry Address
        </label>
        <input
          type="text"
          value={registryAddress}
          onChange={(e) => onRegistryChange(e.target.value)}
          placeholder="0x..."
          className={`w-full bg-gray-800 border rounded-md px-3 py-2 text-sm font-mono focus:outline-none focus:ring-2 focus:ring-indigo-500 ${
            registryAddress !== REGISTRY_ADDRESSES[network]
              ? 'border-yellow-500 text-yellow-200'
              : 'border-gray-700 text-gray-100'
          }`}
        />
      </div>
    </div>
  );
}
