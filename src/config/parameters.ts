export type ParamType = 'number' | 'string' | 'address' | 'bool' | 'select' | 'password' | 'stringArray';

export type ParamSource = 'env' | 'source';

export interface Parameter {
  id: string;
  label: string;
  description: string;
  category: Category;
  type: ParamType;
  source: ParamSource;
  envVar?: string;
  sedPattern?: string;
  sedFile?: string;
  options?: string[]; // for select type
}

export type Category =
  | 'credentials'
  | 'network'
  | 'timing'
  | 'validators'
  | 'slashing'
  | 'feeEconomics'
  | 'feeConstants'
  | 'rewards'
  | 'stakingQueue'
  | 'genesis';

export const CATEGORY_LABELS: Record<Category, string> = {
  credentials: 'Credentials',
  network: 'Network & Registry',
  timing: 'Timing',
  validators: 'Validators',
  slashing: 'Slashing',
  feeEconomics: 'Fee Economics',
  feeConstants: 'Fee Constants',
  rewards: 'Rewards',
  stakingQueue: 'Staking Queue',
  genesis: 'Genesis & Deploy Options',
};

export const CATEGORY_ORDER: Category[] = [
  'credentials',
  'network',
  'timing',
  'validators',
  'slashing',
  'feeEconomics',
  'feeConstants',
  'rewards',
  'stakingQueue',
  'genesis',
];

export const parameters: Parameter[] = [
  // === Credentials ===
  {
    id: 'l1RpcUrl',
    label: 'L1 RPC URL',
    description: 'Sepolia/Mainnet RPC endpoint',
    category: 'credentials',
    type: 'string',
    source: 'env',
    envVar: 'L1_RPC_URL',
  },
  {
    id: 'privateKey',
    label: 'Deployer Private Key',
    description: 'Private key for deploying contracts',
    category: 'credentials',
    type: 'password',
    source: 'env',
    envVar: 'ROLLUP_DEPLOYMENT_PRIVATE_KEY',
  },
  {
    id: 'etherscanApiKey',
    label: 'Etherscan API Key',
    description: 'Optional, for contract verification',
    category: 'credentials',
    type: 'string',
    source: 'env',
    envVar: 'ETHERSCAN_API_KEY',
  },

  // === Timing ===
  {
    id: 'slotDuration',
    label: 'L2 Slot Duration',
    description: 'Duration of each L2 slot in seconds',
    category: 'timing',
    type: 'number',
    source: 'env',
    envVar: 'AZTEC_SLOT_DURATION',
  },
  {
    id: 'epochDuration',
    label: 'Epoch Duration',
    description: 'Number of slots per epoch',
    category: 'timing',
    type: 'number',
    source: 'env',
    envVar: 'AZTEC_EPOCH_DURATION',
  },
  {
    id: 'proofSubmissionEpochs',
    label: 'Proof Submission Epochs',
    description: 'Number of epochs allowed for proof submission',
    category: 'timing',
    type: 'number',
    source: 'env',
    envVar: 'AZTEC_PROOF_SUBMISSION_EPOCHS',
  },
  {
    id: 'inboxLag',
    label: 'Inbox Lag',
    description: 'L1 to L2 message lag',
    category: 'timing',
    type: 'number',
    source: 'env',
    envVar: 'AZTEC_INBOX_LAG',
  },

  // === Validators ===
  {
    id: 'targetCommitteeSize',
    label: 'Target Committee Size',
    description: 'Target number of validators in committee',
    category: 'validators',
    type: 'number',
    source: 'env',
    envVar: 'AZTEC_TARGET_COMMITTEE_SIZE',
  },
  {
    id: 'validatorSetLag',
    label: 'Validator Set Lag (epochs)',
    description: 'Lag in epochs for validator set changes',
    category: 'validators',
    type: 'number',
    source: 'env',
    envVar: 'AZTEC_LAG_IN_EPOCHS_FOR_VALIDATOR_SET',
  },
  {
    id: 'randaoLag',
    label: 'RANDAO Lag (epochs)',
    description: 'Lag in epochs for RANDAO',
    category: 'validators',
    type: 'number',
    source: 'env',
    envVar: 'AZTEC_LAG_IN_EPOCHS_FOR_RANDAO',
  },
  {
    id: 'localEjectionThreshold',
    label: 'Local Ejection Threshold (wei)',
    description: 'Local threshold for ejection warning',
    category: 'validators',
    type: 'string',
    source: 'env',
    envVar: 'AZTEC_LOCAL_EJECTION_THRESHOLD',
  },
  {
    id: 'exitDelay',
    label: 'Exit Delay (seconds)',
    description: 'Delay before validator can exit',
    category: 'validators',
    type: 'number',
    source: 'env',
    envVar: 'AZTEC_EXIT_DELAY_SECONDS',
  },

  // === Slashing ===
  {
    id: 'slasherFlavor',
    label: 'Slasher Flavor',
    description: 'Type of slashing mechanism',
    category: 'slashing',
    type: 'select',
    source: 'env',
    envVar: 'AZTEC_SLASHER_FLAVOR',
    options: ['tally', 'simple'],
  },
  {
    id: 'slashingRoundSize',
    label: 'Round Size (epochs)',
    description: 'Number of epochs per slashing round',
    category: 'slashing',
    type: 'number',
    source: 'env',
    envVar: 'AZTEC_SLASHING_ROUND_SIZE_IN_EPOCHS',
  },
  {
    id: 'slashingQuorum',
    label: 'Quorum',
    description: 'Quorum required for slashing vote',
    category: 'slashing',
    type: 'number',
    source: 'env',
    envVar: 'AZTEC_SLASHING_QUORUM',
  },
  {
    id: 'slashingLifetime',
    label: 'Lifetime (rounds)',
    description: 'How long a slashing proposal remains active',
    category: 'slashing',
    type: 'number',
    source: 'env',
    envVar: 'AZTEC_SLASHING_LIFETIME_IN_ROUNDS',
  },
  {
    id: 'slashingExecutionDelay',
    label: 'Execution Delay (rounds)',
    description: 'Delay before slashing can be executed',
    category: 'slashing',
    type: 'number',
    source: 'env',
    envVar: 'AZTEC_SLASHING_EXECUTION_DELAY_IN_ROUNDS',
  },
  {
    id: 'slashingOffset',
    label: 'Offset (rounds)',
    description: 'Offset for slashing rounds',
    category: 'slashing',
    type: 'number',
    source: 'env',
    envVar: 'AZTEC_SLASHING_OFFSET_IN_ROUNDS',
  },
  {
    id: 'slashingVetoer',
    label: 'Vetoer Address',
    description: 'Address that can veto slashing',
    category: 'slashing',
    type: 'address',
    source: 'env',
    envVar: 'AZTEC_SLASHING_VETOER',
  },
  {
    id: 'slashingDisableDuration',
    label: 'Disable Duration (s)',
    description: 'Duration to disable slashing after veto',
    category: 'slashing',
    type: 'number',
    source: 'env',
    envVar: 'AZTEC_SLASHING_DISABLE_DURATION',
  },
  {
    id: 'slashAmountSmall',
    label: 'Slash Small (wei)',
    description: 'Small slashing penalty amount',
    category: 'slashing',
    type: 'string',
    source: 'env',
    envVar: 'AZTEC_SLASH_AMOUNT_SMALL',
  },
  {
    id: 'slashAmountMedium',
    label: 'Slash Medium (wei)',
    description: 'Medium slashing penalty amount',
    category: 'slashing',
    type: 'string',
    source: 'env',
    envVar: 'AZTEC_SLASH_AMOUNT_MEDIUM',
  },
  {
    id: 'slashAmountLarge',
    label: 'Slash Large (wei)',
    description: 'Large slashing penalty amount',
    category: 'slashing',
    type: 'string',
    source: 'env',
    envVar: 'AZTEC_SLASH_AMOUNT_LARGE',
  },

  // === Fee Economics ===
  {
    id: 'manaTarget',
    label: 'Mana Target',
    description: 'Target mana per block',
    category: 'feeEconomics',
    type: 'number',
    source: 'env',
    envVar: 'AZTEC_MANA_TARGET',
  },
  {
    id: 'provingCostPerMana',
    label: 'Proving Cost Per Mana',
    description: 'Cost of proving per unit of mana',
    category: 'feeEconomics',
    type: 'number',
    source: 'env',
    envVar: 'AZTEC_PROVING_COST_PER_MANA',
  },
  {
    id: 'initialEthPerFeeAsset',
    label: 'Initial ETH/Fee-Asset',
    description: 'Initial exchange rate between ETH and fee asset',
    category: 'feeEconomics',
    type: 'number',
    source: 'env',
    envVar: 'AZTEC_INITIAL_ETH_PER_FEE_ASSET',
  },

  // === Fee Constants (source edits) ===
  {
    id: 'blobsPerCheckpoint',
    label: 'Blobs Per Checkpoint',
    description: 'Number of blobs per checkpoint',
    category: 'feeConstants',
    type: 'number',
    source: 'source',
    sedPattern: 'uint256 constant BLOBS_PER_CHECKPOINT = __VALUE__;',
    sedFile: 'l1-contracts/src/core/libraries/rollup/FeeLib.sol',
  },
  {
    id: 'l1GasPerCheckpoint',
    label: 'L1 Gas Per Checkpoint Proposed',
    description: 'Gas used per checkpoint proposal on L1',
    category: 'feeConstants',
    type: 'string',
    source: 'source',
    sedPattern: 'uint256 constant L1_GAS_PER_CHECKPOINT_PROPOSED = __VALUE__;',
    sedFile: 'l1-contracts/src/core/libraries/rollup/FeeLib.sol',
  },
  {
    id: 'l1GasPerEpochVerified',
    label: 'L1 Gas Per Epoch Verified',
    description: 'Gas used per epoch verification on L1',
    category: 'feeConstants',
    type: 'string',
    source: 'source',
    sedPattern: 'uint256 constant L1_GAS_PER_EPOCH_VERIFIED = __VALUE__;',
    sedFile: 'l1-contracts/src/core/libraries/rollup/FeeLib.sol',
  },
  {
    id: 'minEthPerFeeAsset',
    label: 'Min ETH/Fee-Asset',
    description: 'Minimum ETH per fee asset exchange rate',
    category: 'feeConstants',
    type: 'number',
    source: 'source',
    sedPattern: 'uint256 constant MIN_ETH_PER_FEE_ASSET = __VALUE__;',
    sedFile: 'l1-contracts/src/core/libraries/rollup/FeeLib.sol',
  },
  {
    id: 'maxEthPerFeeAsset',
    label: 'Max ETH/Fee-Asset',
    description: 'Maximum ETH per fee asset exchange rate',
    category: 'feeConstants',
    type: 'string',
    source: 'source',
    sedPattern: 'uint256 constant MAX_ETH_PER_FEE_ASSET = __VALUE__;',
    sedFile: 'l1-contracts/src/core/libraries/rollup/FeeLib.sol',
  },
  {
    id: 'maxPriceModifierBps',
    label: 'Max Price Modifier BPS',
    description: 'Maximum fee asset price modifier in basis points',
    category: 'feeConstants',
    type: 'number',
    source: 'source',
    sedPattern: 'uint256 constant MAX_FEE_ASSET_PRICE_MODIFIER_BPS = __VALUE__;',
    sedFile: 'l1-contracts/src/core/libraries/rollup/FeeLib.sol',
  },
  {
    id: 'minCongestionMultiplier',
    label: 'Min Congestion Multiplier',
    description: 'Minimum congestion multiplier',
    category: 'feeConstants',
    type: 'string',
    source: 'source',
    sedPattern: 'uint256 constant MINIMUM_CONGESTION_MULTIPLIER = __VALUE__;',
    sedFile: 'l1-contracts/src/core/libraries/rollup/FeeLib.sol',
  },

  // === Rewards (source edits) ===
  {
    id: 'sequencerBps',
    label: 'Sequencer BPS',
    description: 'Sequencer reward in basis points',
    category: 'rewards',
    type: 'number',
    source: 'source',
    sedPattern: 'sequencerBps = __VALUE__;',
    sedFile: 'l1-contracts/script/deploy/RollupConfiguration.sol',
  },
  {
    id: 'checkpointReward',
    label: 'Checkpoint Reward',
    description: 'Reward per checkpoint',
    category: 'rewards',
    type: 'string',
    source: 'source',
    sedPattern: 'checkpointReward = __VALUE__;',
    sedFile: 'l1-contracts/script/deploy/RollupConfiguration.sol',
  },
  {
    id: 'boostIncrement',
    label: 'Boost Increment',
    description: 'Score increment per boost',
    category: 'rewards',
    type: 'string',
    source: 'source',
    sedPattern: 'increment: __VALUE__',
    sedFile: 'l1-contracts/script/deploy/RollupConfiguration.sol',
  },
  {
    id: 'boostMaxScore',
    label: 'Boost Max Score',
    description: 'Maximum boost score',
    category: 'rewards',
    type: 'string',
    source: 'source',
    sedPattern: 'maxScore: __VALUE__',
    sedFile: 'l1-contracts/script/deploy/RollupConfiguration.sol',
  },
  {
    id: 'boostA',
    label: 'Boost A',
    description: 'Boost parameter A',
    category: 'rewards',
    type: 'string',
    source: 'source',
    sedPattern: 'a: __VALUE__',
    sedFile: 'l1-contracts/script/deploy/RollupConfiguration.sol',
  },
  {
    id: 'boostMinimum',
    label: 'Boost Minimum',
    description: 'Minimum boost value',
    category: 'rewards',
    type: 'string',
    source: 'source',
    sedPattern: 'minimum: __VALUE__',
    sedFile: 'l1-contracts/script/deploy/RollupConfiguration.sol',
  },
  {
    id: 'boostK',
    label: 'Boost K',
    description: 'Boost parameter K',
    category: 'rewards',
    type: 'string',
    source: 'source',
    sedPattern: 'k: __VALUE__',
    sedFile: 'l1-contracts/script/deploy/RollupConfiguration.sol',
  },

  // === Staking Queue ===
  {
    id: 'bootstrapValidatorSetSize',
    label: 'Bootstrap Validator Set Size',
    description: 'Initial validator set size for bootstrap',
    category: 'stakingQueue',
    type: 'number',
    source: 'env',
    envVar: 'AZTEC_ENTRY_QUEUE_BOOTSTRAP_VALIDATOR_SET_SIZE',
  },
  {
    id: 'bootstrapFlushSize',
    label: 'Bootstrap Flush Size',
    description: 'Flush size during bootstrap',
    category: 'stakingQueue',
    type: 'number',
    source: 'env',
    envVar: 'AZTEC_ENTRY_QUEUE_BOOTSTRAP_FLUSH_SIZE',
  },
  {
    id: 'flushSizeMin',
    label: 'Flush Size Min',
    description: 'Minimum flush size for entry queue',
    category: 'stakingQueue',
    type: 'number',
    source: 'env',
    envVar: 'AZTEC_ENTRY_QUEUE_FLUSH_SIZE_MIN',
  },
  {
    id: 'flushSizeQuotient',
    label: 'Flush Size Quotient',
    description: 'Quotient for computing flush size',
    category: 'stakingQueue',
    type: 'number',
    source: 'env',
    envVar: 'AZTEC_ENTRY_QUEUE_FLUSH_SIZE_QUOTIENT',
  },
  {
    id: 'maxFlushSize',
    label: 'Max Flush Size',
    description: 'Maximum flush size for entry queue',
    category: 'stakingQueue',
    type: 'number',
    source: 'env',
    envVar: 'AZTEC_ENTRY_QUEUE_MAX_FLUSH_SIZE',
  },

  // === Genesis & Deploy Options ===
  {
    id: 'sponsoredFpc',
    label: 'Sponsored FPC',
    description: 'Enable sponsored fee payment contract',
    category: 'genesis',
    type: 'bool',
    source: 'env',
    envVar: 'SPONSORED_FPC',
  },
  {
    id: 'testAccounts',
    label: 'Test Accounts',
    description: 'Deploy test accounts',
    category: 'genesis',
    type: 'bool',
    source: 'env',
    envVar: 'TEST_ACCOUNTS',
  },
  {
    id: 'realVerifier',
    label: 'Real Verifier',
    description: 'Use real verifier contract',
    category: 'genesis',
    type: 'bool',
    source: 'env',
    envVar: 'REAL_VERIFIER',
  },
  {
    id: 'initialValidators',
    label: 'Initial Validators',
    description: 'Comma-separated list of initial validator addresses',
    category: 'genesis',
    type: 'stringArray',
    source: 'env',
    envVar: 'INITIAL_VALIDATORS',
  },
];

export function getParametersByCategory(category: Category): Parameter[] {
  return parameters.filter((p) => p.category === category);
}
