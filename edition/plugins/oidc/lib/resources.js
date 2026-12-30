import { normalizeModels } from './profile.js'
import { MODEL_TYPES } from './model-types.js'

const CONSERVATIVE_MODEL = Object.freeze({ contextWindow: 32768, maxTokens: 4096, input: ['text'], reasoning: false })
const MODALITIES = new Set(['text', 'image'])
const positiveInteger = value => Number.isSafeInteger(value) && value > 0
const validInput = value => Array.isArray(value) && value.length > 0
  && value.every(item => MODALITIES.has(item)) && new Set(value).size === value.length

// A gateway catalog may also contain embedding, ranking and media models.
// Type metadata classifies authorized rows; it never grants model access.
export function normalizeResourceModels(raw, profile, capabilityFallbackIDs) {
  if (!Array.isArray(raw?.data) || raw.data.length > 128) throw new Error('invalid model catalog')
  const reviewed = new Map(profile.provider.models.map(model => [model.id, model]))
  const models = raw.data.map(row => {
    const id = typeof row?.id === 'string' ? row.id.trim() : ''
    const local = reviewed.get(id)
    // The current server declaration wins. Local metadata fills an absent type,
    // but cannot turn an explicit unknown/future server type into a chat model.
    const type = row.type === undefined
      ? local?.type ?? 'unknown'
      : MODEL_TYPES.includes(row.type) ? row.type : 'unknown'
    const advertisedContext = positiveInteger(row.contextWindow) ? row.contextWindow : undefined
    const advertisedMax = positiveInteger(row.maxTokens) ? row.maxTokens : undefined
    const advertisedInput = validInput(row.input) ? [...new Set(row.input)] : undefined
    const advertisedReasoning = typeof row.reasoning === 'boolean' ? row.reasoning : undefined
    const advertisedName = typeof row.name === 'string' && row.name.trim() && row.name.trim().length <= 256 ? row.name.trim() : undefined
    const complete = advertisedContext !== undefined && advertisedMax !== undefined && advertisedMax <= advertisedContext
      && advertisedInput !== undefined && advertisedReasoning !== undefined

    if (!local && !complete) {
      // Unknown model without a complete capability declaration: never inherit
      // the provider's 1M/256k defaults. Use deliberately small safe bounds.
      capabilityFallbackIDs?.add(id)
      return { ...CONSERVATIVE_MODEL, input: [...CONSERVATIVE_MODEL.input], id, ...(advertisedName ? { name: advertisedName } : { name: id }), type }
    }

    // For a reviewed model, only individually valid server fields override its
    // reviewed values. Invalid/missing fields leave the reviewed content intact.
    const model = { ...(local ?? { id, name: advertisedName ?? id, input: [...advertisedInput], reasoning: advertisedReasoning }), type }
    if (advertisedName !== undefined) model.name = advertisedName
    if (advertisedInput !== undefined) model.input = [...advertisedInput]
    if (advertisedReasoning !== undefined) model.reasoning = advertisedReasoning
    if (advertisedContext !== undefined && (advertisedMax === undefined || advertisedMax <= advertisedContext)) {
      model.contextWindow = advertisedContext
    }
    if (advertisedMax !== undefined && advertisedMax <= (advertisedContext ?? model.contextWindow ?? Infinity)) {
      model.maxTokens = advertisedMax
    }
    if (model.contextWindow !== undefined && model.maxTokens !== undefined) {
      model.maxTokens = Math.min(model.maxTokens, model.contextWindow)
    }
    // maxTokens is a model capability; defaultMaxTokens is this deployment's
    // verified output budget. Cap the former with the latter instead of
    // changing the established 1,048,576 / 256,000 baseline.
    const budget = profile.provider.defaultMaxTokens
    if (positiveInteger(budget)) {
      model.maxTokens = Math.min(model.maxTokens ?? budget, budget)
    }
    return model
  })
  // Keep the full typed catalog; only the DSH conversation projection uses LLMs.
  return models.length === 0 ? Object.freeze([]) : normalizeModels(models, profile.provider.id)
}

export function emptyResources(profile) {
  return {
    profileID: profile.id,
    modelSource: profile.provider?.modelSource ?? 'none',
    models: profile.provider?.models ?? [],
    issues: [],
  }
}
