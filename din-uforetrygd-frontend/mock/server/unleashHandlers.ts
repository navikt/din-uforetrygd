import type { Express } from 'express'

const localFlags = {
  'din-uforetrygd.dine-muligheter': true,
  'din.uforetrygd.forside.snarvei.regelverksendringer2026': true,
  'din-uforetrygd.etteroppgjor-informasjon': false,
  'din-uforetrygd.informasjon.inntekt-neste-ar': false,
  'din-uforetrygd.informasjon.desember-omregning': false,
  'din-uforetrygd.informasjon.skatteetaten-brev': true,
}

const features = Object.entries(localFlags).map(([name, enabled]) => ({
  name,
  enabled,
  strategies: [],
  variants: [],
  impressionData: false,
}))

export const registerUnleashHandlers = (server: Express) => {
  server.get('/api/client/features', (_request, response) => {
    response.json({ version: 1, features })
  })
  server.post('/api/client/metrics', (_request, response) => {
    response.sendStatus(202)
  })
}
