export type Network = 'testnet' | 'mainnet';

export const REGISTRY_ADDRESSES: Record<Network, string> = {
  testnet: '0xa0bfb1b494fb49041e5c6e8c2c1be09cd171c6ba',
  mainnet: '0x35b22e09Ee0390539439E24f06Da43D83f90e298',
};

type Defaults = Record<string, string>;

const SHARED_DEFAULTS: Defaults = {
  // Credentials — no defaults
  l1RpcUrl: '',
  privateKey: '',
  etherscanApiKey: '',

  // Fee Constants (source edits — same for both networks)
  blobsPerCheckpoint: '3',
  l1GasPerCheckpoint: '300_000',
  l1GasPerEpochVerified: '1_000_000',
  minEthPerFeeAsset: '100',
  maxEthPerFeeAsset: '1e14',
  maxPriceModifierBps: '100',
  minCongestionMultiplier: '1e9',

  // Rewards (source edits — same for both networks)
  sequencerBps: '7000',
  checkpointReward: '400e18',
  boostIncrement: '125_000',
  boostMaxScore: '15_000_000',
  boostA: '1000',
  boostMinimum: '100_000',
  boostK: '1_000_000',

  // Staking Queue (same for both networks)
  bootstrapValidatorSetSize: '0',
  bootstrapFlushSize: '0',
  flushSizeMin: '48',
  flushSizeQuotient: '2',
  maxFlushSize: '48',
};

export const NETWORK_DEFAULTS: Record<Network, Defaults> = {
  testnet: {
    ...SHARED_DEFAULTS,

    // Timing
    slotDuration: '72',
    epochDuration: '32',
    proofSubmissionEpochs: '1',
    inboxLag: '1',

    // Validators
    targetCommitteeSize: '48',
    validatorSetLag: '2',
    randaoLag: '2',
    localEjectionThreshold: '199000e18',
    exitDelay: '172800',

    // Slashing
    slasherFlavor: 'tally',
    slashingRoundSize: '4',
    slashingQuorum: '65',
    slashingLifetime: '5',
    slashingExecutionDelay: '2',
    slashingOffset: '2',
    slashingVetoer: '0xdfe19Da6a7b26fCb8Fe40fea2c628685E4067389',
    slashingDisableDuration: '432000',
    slashAmountSmall: '10e18',
    slashAmountMedium: '20e18',
    slashAmountLarge: '50e18',

    // Fee Economics
    manaTarget: '150000000',
    provingCostPerMana: '100',
    initialEthPerFeeAsset: '10000000',

    // Genesis
    sponsoredFpc: 'true',
    testAccounts: 'false',
    realVerifier: 'true',
    initialValidators: '',
  },
  mainnet: {
    ...SHARED_DEFAULTS,

    // Timing
    slotDuration: '72',
    epochDuration: '32',
    proofSubmissionEpochs: '1',
    inboxLag: '1',

    // Validators
    targetCommitteeSize: '24',
    validatorSetLag: '2',
    randaoLag: '2',
    localEjectionThreshold: '196000e18',
    exitDelay: '345600',

    // Slashing
    slasherFlavor: 'tally',
    slashingRoundSize: '4',
    slashingQuorum: '65',
    slashingLifetime: '34',
    slashingExecutionDelay: '28',
    slashingOffset: '2',
    slashingVetoer: '0xBbB4aF368C1098A35E4a2eBb79B5EeBfdFC53b6F',
    slashingDisableDuration: '259200',
    slashAmountSmall: '2000e18',
    slashAmountMedium: '2000e18',
    slashAmountLarge: '2000e18',

    // Fee Economics
    manaTarget: '0',
    provingCostPerMana: '0',
    initialEthPerFeeAsset: '10000000',

    // Genesis
    sponsoredFpc: 'false',
    testAccounts: 'false',
    realVerifier: 'true',
    initialValidators: '',
  },
};
