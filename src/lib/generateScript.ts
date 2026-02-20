import { parameters, Parameter } from '../config/parameters';

interface ScriptInput {
  values: Record<string, string>;
  defaults: Record<string, string>;
  registryAddress: string;
}

/** Escape a string for use in a sed BRE (Basic Regular Expression) pattern. */
function escapeForSedPattern(s: string): string {
  return s.replace(/[\\/.^$*[\]&]/g, '\\$&');
}

/** Escape a string for use in a sed replacement. Only \, /, and & are special. */
function escapeForSedReplacement(s: string): string {
  return s.replace(/[\\/&]/g, '\\$&');
}

/** Build a sed command that replaces a value in a Solidity source file. */
function buildSedCommand(param: Parameter, newValue: string, defaultValue: string): string | null {
  if (!param.sedPattern || !param.sedFile) return null;
  if (newValue === defaultValue) return null;

  const oldLine = param.sedPattern.replace('__VALUE__', escapeForSedPattern(defaultValue));
  const newLine = param.sedPattern.replace('__VALUE__', escapeForSedReplacement(newValue));

  return `sed -i 's/${oldLine}/${newLine}/' "$REPO_ROOT/${param.sedFile}"`;
}

export function generateScript({ values, defaults, registryAddress }: ScriptInput): string {
  const lines: string[] = [];

  lines.push('#!/bin/bash');
  lines.push('set -euo pipefail');
  lines.push('');
  lines.push('REPO_ROOT="$(git rev-parse --show-toplevel)"');
  lines.push('');

  // === Source File Patches ===
  const sourceParams = parameters.filter((p) => p.source === 'source');
  const sedCommands: string[] = [];
  for (const param of sourceParams) {
    const val = values[param.id] ?? '';
    const def = defaults[param.id] ?? '';
    const cmd = buildSedCommand(param, val, def);
    if (cmd) sedCommands.push(cmd);
  }

  if (sedCommands.length > 0) {
    lines.push('# === Source File Patches ===');
    lines.push('# Patching hardcoded constants that differ from compiled defaults');
    for (const cmd of sedCommands) {
      lines.push(cmd);
    }
    lines.push('');
    lines.push('# === Rebuild Contracts ===');
    lines.push('cd "$REPO_ROOT/l1-contracts" && forge build');
    lines.push('cd "$REPO_ROOT"');
    lines.push('');
  }

  // === Environment Variables ===
  lines.push('# === Environment Variables ===');
  const envParams = parameters.filter(
    (p) => p.source === 'env' && p.envVar && p.category !== 'credentials',
  );

  for (const param of envParams) {
    const val = values[param.id] ?? '';
    if (val === '') continue;

    if (param.type === 'stringArray') {
      // For arrays, export as comma-separated or empty
      lines.push(`export ${param.envVar}="${val}"`);
    } else {
      lines.push(`export ${param.envVar}="${val}"`);
    }
  }
  lines.push('');

  // === Compute Genesis Values ===
  lines.push('# === Compute Genesis Values ===');
  lines.push('cd "$REPO_ROOT/yarn-project"');
  lines.push(
    'genesis_json=$(node --no-warnings "$REPO_ROOT/yarn-project/aztec/dest/bin/index.js" compute-genesis-values)',
  );
  lines.push('cd "$REPO_ROOT"');
  lines.push('export VK_TREE_ROOT=$(echo "$genesis_json" | jq -r \'.vkTreeRoot\')');
  lines.push(
    'export PROTOCOL_CONTRACTS_HASH=$(echo "$genesis_json" | jq -r \'.protocolContractsHash\')',
  );
  lines.push(
    'export GENESIS_ARCHIVE_ROOT=$(echo "$genesis_json" | jq -r \'.genesisArchiveRoot\')',
  );
  lines.push('');

  // === Credentials & Deploy ===
  lines.push('# === Credentials & Deploy ===');
  const rpcUrl = values['l1RpcUrl'] ?? '';
  const privKey = values['privateKey'] ?? '';
  const etherscanKey = values['etherscanApiKey'] ?? '';

  lines.push(`export L1_RPC_URL="${rpcUrl}"`);
  lines.push(`export ROLLUP_DEPLOYMENT_PRIVATE_KEY="${privKey}"`);
  if (etherscanKey) {
    lines.push(`export ETHERSCAN_API_KEY="${etherscanKey}"`);
  }
  lines.push('');

  lines.push('# === Deploy ===');
  lines.push(
    `"$REPO_ROOT/l1-contracts/scripts/run_rollup_upgrade.sh" "${registryAddress}"`,
  );

  return lines.join('\n');
}
