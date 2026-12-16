import { BodyShort, Box, Heading, Link, VStack } from '@navikt/ds-react'
import { isEnabled } from '@/utils/unleash'
import { notFound } from 'next/navigation'
import type React from 'react'

interface InfoBoksProps {
  skalVise: boolean
}

export const SkatteetatenBrevInfoboks = ({ skalVise }: InfoBoksProps) => {
  return (
    skalVise && (
      <Box background="accent-moderate" paddingBlock="space-32" paddingInline="space-24" borderRadius="12">
        <VStack gap="space-8">
          <Heading level="2" size="medium">
            Skatteetaten skal sende 9 400 vedtaksbrev om trekk i uføretrygden 21. desember
          </Heading>
          <BodyShort>
            Du som har fått tilbakekreving i etteroppgjøret, og som ikke har betalt hele fakturaen, vil få dette brevet.
          </BodyShort>
          <Link href="/uforetrygd/selvbetjening/informasjon">Her kan du lese mer om brevet og hva du kan gjøre.</Link>
        </VStack>
      </Box>
    )
  )
}

const SkatteetatenBrevInformasjon = async () => {
  const skalVise = await isEnabled('din-uforetrygd.informasjon.skatteetaten-brev')
  if (!skalVise) return notFound()

  return (
    <div style={{ marginBottom: '56px' }}>
      <VStack gap="space-24">
        <section>
          <Heading level="2" size="large" spacing>
            Skatteetaten skal sende 9 400 vedtaksbrev om trekk i uføretrygden 21. desember
          </Heading>
          <BodyShort spacing>
            Du som har fått tilbakekreving i etteroppgjøret, og som ikke har betalt hele fakturaen fra Skatteetaten
            innen fristen, vil få et brev om trekk i uføretrygden fra neste år. Skatteetaten kaller dette avregning. Det
            er innkrevingsmyndigheten hos Skatteetaten som krever inn dette for Nav. Du vil få brevet i den digitale
            postkassen du har valgt, eller som brev i fysisk brevpost.
          </BodyShort>
          <BodyShort spacing>
            I brevet stå det hvor mye du faktisk må betale tilbake fra januar 2027, og hvor stort trekk du får hver
            måned. Månedlig trekkbeløp er vanligvis 10 % av uføretrygden. Du får ikke betalingsanmerkning selv om du får
            trekk i uføretrygden.{' '}
          </BodyShort>
        </section>
        <section>
          <Heading level="3" size="medium" spacing>
            Dette kan du gjøre
          </Heading>
          <BodyShort spacing>
            Har du spørsmål om brevet eller selve innkrevingen, kan du{' '}
            <Link href="https://www.skatteetaten.no/kontakt/" target="_blank">
              kontakte Skatteetaten (åpnes i ny fane)
            </Link>
            .
          </BodyShort>
          <BodyShort spacing>
            Hvis du mener det månedlige trekket i uføretrygden din er for høyt, kan du søke om å få et lavere trekk.{' '}
            <Link
              href="https://www.skatteetaten.no/person/betaling-og-innkreving/tema/krav-fra-helfo-garantikassen-nav/uforetrygd/"
              target="_blank"
            >
              Du kan søke om lavere trekk på Skatteetaten sin nettside eller ved å kontakte Skatteetaten (åpnes i ny
              fane)
            </Link>
            .
          </BodyShort>
          <BodyShort spacing>
            Hvis du har spørsmål om etteroppgjøret, eller du mener at noe er feil i etteroppgjøret, kan du{' '}
            <Link href="https://www.nav.no/kontaktoss" target="_blank">
              kontakte oss (åpnes i ny fane)
            </Link>
            .
          </BodyShort>
        </section>
      </VStack>
    </div>
  )
}
export default SkatteetatenBrevInformasjon
