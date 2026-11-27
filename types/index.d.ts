export type Quota = { kind: string; percentUsed: number; resetsAt?: string }

declare module 'claude-code' {
  interface PluginState {
    'quota-band': { quotas: Quota[]; isHidden: boolean }
  }
}
