import { atom, read, update } from 'claude-code'
import type { Register } from 'claude-code'

import type { Quota } from '../types'

const quotas = atom({ plugin: 'quota-band', key: 'quotas' } as const, [] as Quota[])
const isHidden = atom({ plugin: 'quota-band', key: 'isHidden' } as const, false)

const LABELS: Record<string, string> = {
  five_hour: 'Session 5 h',
  seven_day: 'Semaine',
  seven_day_opus: 'Semaine (Opus)',
  seven_day_sonnet: 'Semaine (Sonnet)',
  spend_limit: 'Dépenses',
}

const label = (kind: string) => LABELS[kind] ?? kind

const color = (p: number) => (p >= 90 ? 'red' : p >= 70 ? '#ff9f0a' : 'green')
const HEX: Record<string, string> = { red: '#ff453a', '#ff9f0a': '#ff9f0a', green: '#30d158' }

/** "dans 2 h 14" / "dans 3 j 5 h" */
const resetIn = (iso: string | undefined, now: number) => {
  if (!iso) return ''
  const ms = Date.parse(iso) - now
  if (!Number.isFinite(ms)) return ''
  if (ms <= 0) return '· imminente'
  const min = Math.round(ms / 60000)
  const d = Math.floor(min / 1440)
  const h = Math.floor((min % 1440) / 60)
  const m = min % 60
  if (d > 0) return `· ${d} j ${h} h`
  if (h > 0) return `· ${h} h ${String(m).padStart(2, '0')}`
  return `· ${m} min`
}

export const register: Register = on => {
  on('session.start', async ($, e, next) => {
    await $.command.register({ name: 'quotas', description: 'Afficher / masquer le bandeau des quotas' })
    const { rateLimits } = await $.session.usage()
    await update($, quotas, () => rateLimits.map(r => ({ ...r })))
    return next(e)
  })

  on('session.measure', async ($, e, next) => {
    if (e.changed.includes('rateLimits')) {
      await update($, quotas, () => e.rateLimits.map(r => ({ ...r })))
    }
    return next(e)
  })

  on('command.run', async ($, e, next) => {
    if (e.command !== 'quotas') return next(e)
    const hidden = await read($, isHidden)
    await update($, isHidden, () => !hidden)
    return { text: hidden ? 'Bandeau des quotas affiché.' : 'Bandeau des quotas masqué.' }
  })

  on('ui.render', { component: 'AbovePrompt' }, async ($, e, next) => {
    if (e.props.hasSurvey || (await read($, isHidden))) return next(e)

    const list = await read($, quotas)
    const ui = $.ui.resolve(e)
    const { Box, Text } = ui
    const Svg = (ui as { Svg?: typeof ui.Box }).Svg as any
    const now = await $.clock.now()
    const isTerminal = e.surface === 'terminal'

    if (list.length === 0) {
      return (
        <Box>
          <Text dimColor>Quotas : en attente de la première réponse du modèle…</Text>
        </Box>
      )
    }

    const graphical = !isTerminal && 'Svg' in (ui as object)
    const termBar = Math.max(8, Math.min(16, Math.floor(e.props.bodyColumns / 8)))

    const thinBar = (p: number) => {
      const c = HEX[color(p)]
      const W = 120, H = 4
      const fill = p > 0 ? Math.max(H, (p / 100) * W) : 0
      return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">` +
        `<rect width="${W}" height="${H}" rx="2" fill="#8e8e93" fill-opacity="0.3"/>` +
        (fill ? `<rect width="${fill.toFixed(1)}" height="${H}" rx="2" fill="${c}"/>` : '') +
        `</svg>`
    }

    return (
      <Box flexDirection="row" columnGap={3} alignItems="center" flexWrap="wrap">
        {list.map(q => {
          const p = Math.max(0, Math.min(100, q.percentUsed))
          const filled = Math.round((p / 100) * termBar)
          return (
            <Box key={q.kind} flexDirection="row" columnGap={1} alignItems="center" flexShrink={0}>
              <Text bold>{label(q.kind)}</Text>
              {graphical ? (
                <Svg source={thinBar(p)} alt={`${label(q.kind)} : ${Math.round(p)} % utilisé`} width={120} height={4} />
              ) : (
                <Text>
                  <Text color={color(p)}>{'━'.repeat(filled)}</Text>
                  <Text dimColor>{'━'.repeat(termBar - filled)}</Text>
                </Text>
              )}
              <Text color={color(p)}>{`${Math.round(q.percentUsed)}%`}</Text>
              <Text dimColor>{resetIn(q.resetsAt, now)}</Text>
            </Box>
          )
        })}
      </Box>
    )
  })
}
