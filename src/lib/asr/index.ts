import type { ASRProvider } from './types'
import { mockProvider } from './mockProvider'

const providers: Record<string, ASRProvider> = {
  mock: mockProvider,
}

export function getASRProvider(): ASRProvider {
  const key = process.env.ASR_PROVIDER || 'mock'
  return providers[key] ?? mockProvider
}

export * from './types'
