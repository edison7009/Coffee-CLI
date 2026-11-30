#!/usr/bin/env node
// Refreshes the model price table from the public models.dev catalogue.
//
// The full catalogue is several megabytes and covers hundreds of providers; the
// app only needs list prices for the models its tools run, keyed by model id,
// plus what the model menus show (maker, name, inputs, context).
// This trims it to the first-party providers below and writes the same table
// to the website (served as coffeecli.com/prices.json, reachable from China)
// and to the app bundle (the fallback when the site cannot be reached).
//
//   node scripts/refresh-prices.mjs            fetch and write both files
//   node scripts/refresh-prices.mjs <file>     read a saved catalogue instead
//
// Exit code 0 always means the files were written (possibly unchanged); a
// fetch or shape failure exits non-zero and writes nothing.

import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const SOURCE = 'https://models.dev/api.json';
const root = join(dirname(fileURLToPath(import.meta.url)), '..');
// The website's table, and the app's own copy when the private Pro checkout is here (./pro).
const OUTPUTS = [join(root, 'Web-Home', 'prices.json'), join(root, 'pro', 'ui', 'src', 'lib', 'model-prices.json')]
  .filter(output => existsSync(dirname(output)));

// First-party providers, most authoritative first: when two list the same id,
// the earlier one's price wins.
export const PROVIDERS = [
  'anthropic', 'openai', 'google', 'xai', 'deepseek', 'mistral',
  'moonshotai', 'moonshotai-cn', 'zhipuai', 'zai', 'alibaba', 'alibaba-cn',
  'minimax', 'xiaomi', 'stepfun', 'volcengine',
];

const number = value => typeof value === 'number' && Number.isFinite(value) && value >= 0 ? value : undefined;

/** One price in USD per million tokens, keeping only what billing needs. */
function price(cost) {
  const out = {};
  for (const key of ['input', 'output', 'cache_read', 'cache_write']) {
    const value = number(cost?.[key]);
    if (value !== undefined) out[key] = value;
  }
  return out;
}

const MODALITIES = ['text', 'image', 'pdf', 'audio', 'video'];
// The maker, from the model's family: a provider may host another maker's model (Alibaba Cloud serves Kimi).
const MAKERS = [
  [/^claude/, 'anthropic'], [/^(gpt|o|o-pro|text-embedding)(-|$)/, 'openai'], [/^(gemini|gemma|nano-banana|lyria)/, 'google'],
  [/^grok/, 'xai'], [/^deepseek/, 'deepseek'], [/^(codestral|mistral|ministral|magistral|voxtral)/, 'mistral'],
  [/^kimi/, 'moonshotai'], [/^glm/, 'zhipuai'], [/^(qwen|tongyi)/, 'alibaba'], [/^minimax/, 'minimax'],
  [/^mimo/, 'xiaomi'], [/^step/, 'stepfun'], [/^seed/, 'volcengine'],
];
// A family we don't place falls back to the host, its China endpoint counted as the same maker.
const HOSTS = { 'moonshotai-cn': 'moonshotai', 'alibaba-cn': 'alibaba', zai: 'zhipuai' };
const maker = (provider, family) => MAKERS.find(([pattern]) => pattern.test(String(family ?? '')))?.[1] ?? HOSTS[provider] ?? provider;

/** What a model menu shows besides the price: its maker, name, inputs and context. */
function meta(provider, model) {
  const out = { provider: maker(provider, model.family), name: typeof model.name === 'string' ? model.name : undefined };
  const input = (Array.isArray(model.modalities?.input) ? model.modalities.input : []).filter(kind => MODALITIES.includes(kind));
  if (input.length) out.input = input;
  if (model.reasoning === true) out.reasoning = true;
  if (model.tool_call === true) out.tools = true;
  if (model.open_weights === true) out.open = true;
  const context = number(model.limit?.context);
  if (context) out.context = context;
  return out;
}

/** The trimmed table: { source, models: { "<id>": { input, output, cache_read?, cache_write?, tiers?, meta } } }. */
export function trim(catalogue) {
  const models = {};
  for (const provider of PROVIDERS) {
    for (const [id, model] of Object.entries(catalogue?.[provider]?.models ?? {})) {
      const key = id.toLowerCase();
      if (models[key] || !model?.cost) continue;
      const base = price(model.cost);
      if (base.input === undefined || base.output === undefined) continue;
      // Some models charge more once a request's prompt passes a size.
      const tiers = (Array.isArray(model.cost.tiers) ? model.cost.tiers : [])
        .map(tier => ({ size: number(tier?.tier?.size), ...price(tier) }))
        .filter(tier => tier.size && tier.input !== undefined && tier.output !== undefined)
        .sort((a, b) => a.size - b.size);
      models[key] = { ...(tiers.length ? { ...base, tiers } : base), meta: meta(provider, model) };
    }
  }
  const sorted = Object.fromEntries(Object.keys(models).sort().map(key => [key, models[key]]));
  return { source: 'models.dev', models: sorted };
}

async function main() {
  const file = process.argv[2];
  const catalogue = file ? JSON.parse(readFileSync(file, 'utf8')) : await (await fetch(SOURCE, { signal: AbortSignal.timeout(60_000) })).json();
  const table = trim(catalogue);
  const count = Object.keys(table.models).length;
  // A catalogue that lost its main providers is a broken fetch, not a price change.
  if (count < 50 || !Object.keys(table.models).some(id => id.startsWith('claude-'))) {
    throw new Error(`refusing a price table of ${count} models`);
  }
  const text = JSON.stringify(table, null, 1) + '\n';
  for (const output of OUTPUTS) writeFileSync(output, text);
  console.log(`prices: ${count} models`);
}

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  main().catch(error => { console.error(error.message ?? error); process.exit(1); });
}
