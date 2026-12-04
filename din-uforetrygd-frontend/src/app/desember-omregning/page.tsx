import { BodyShort, Box, Button, Heading, Link, List, VStack } from '@navikt/ds-react'
import { ListItem } from '@navikt/ds-react/List'
import { isEnabled } from '@/utils/unleash'
import { notFound } from 'next/navigation'
import type React from 'react'
import { leggTilPidHvisVeileder } from '@/utils/getUrl/getUrl'
import { env } from '@/env'

interface InfoBoksProps {
  skalVise: boolean
}

export const DesemberOmregningInfoBoks = ({ skalVise }: InfoBoksProps) => {
  return (
    skalVise && (
      <Box background="accent-moderate" paddingBlock="space-32" paddingInline="space-24" borderRadius="12">
        <VStack gap="space-8">
          <Heading level="2" size="medium">
            Lørdag 5. desember sender vi ut rundt 100 000 brev
          </Heading>
          <BodyShort>
            Du får brev hvis du:
            <List as="ul" style={{ margin: '12px 0' }}>
              <ListItem>
                har hatt inntekt ved siden av uføretrygden i år, men ikke har meldt inn forventet inntekt for neste år
              </ListItem>
              <ListItem>
                får høyere bunnfradrag (tidligere kalt inntektsgrense) i løpet av 2027, og dermed kan tjene mer før
                uføretrygden blir redusert
              </ListItem>
              <ListItem>får barnetillegg som blir beregnet på nytt etter justeringen av grunnbeløpet (G)</ListItem>
              <ListItem>har overgang til alderspensjon i 2027</ListItem>
            </List>
          </BodyShort>
          <Link href="/uforetrygd/selvbetjening/desember-omregning">Les mer om brevutsendelsen her.</Link>
        </VStack>
      </Box>
    )
  )
}

interface Props {
  searchParams: Promise<{ pid?: string }>
}

const DesemberOmregning = async ({ searchParams }: Props) => {
  const skalVise = await isEnabled('din-uforetrygd.informasjon.desember-omregning')
  if (!skalVise) return notFound()

  const { pid } = await searchParams

  return (
    <div style={{ marginBottom: '56px' }}>
      <VStack gap="space-24">
        <section>
          <Heading level="2" size="large" spacing>
            Lørdag 5. desember sender vi ut rundt 100 000 brev
          </Heading>
          <BodyShort spacing>
            Du får brev hvis du:
            <List as="ul" style={{ margin: '12px 0' }}>
              <ListItem>
                har hatt inntekt ved siden av uføretrygden i år, men ikke har meldt inn forventet inntekt for neste år
              </ListItem>
              <ListItem>
                får høyere bunnfradrag (tidligere kalt inntektsgrense) i løpet av 2027, og dermed kan tjene mer før
                uføretrygden blir redusert
              </ListItem>
              <ListItem>får barnetillegg som blir beregnet på nytt etter justeringen av grunnbeløpet (G)</ListItem>
              <ListItem>har overgang til alderspensjon i 2027</ListItem>
            </List>
          </BodyShort>
        </section>
        <section>
          <Heading level="3" size="medium" spacing>
            Derfor sender vi brev i helgen
          </Heading>
          <BodyShort spacing>
            Vi vet at å få brev fra oss kan skape uro og bekymringer, og særlig når de kommer på et tidspunkt
            kontaktsenteret vårt er stengt. Vi jobber med praksisen rundt brevutsendelsene våre, men det vil ta tid før
            eventuelle endringer blir gjort i fagsystemene våre.
          </BodyShort>
          <BodyShort spacing>
            Lørdag 5. desember skal vi beregne neste års uføretrygd for rundt 100 000 personer. Beregningene må vi gjøre
            i saksbehandlingssystemet vårt. For å unngå stans i saksbehandlingen, som ville ført til lengre
            saksbehandlingstider, gjør vi beregningene i helgen.
          </BodyShort>
          <BodyShort spacing>
            Systemene våre er laget slik at de automatisk sender ut vedtaksbrev med en gang beregningene er ferdige.
            Systemene er laget slik fordi forvaltningsloven stiller krav til at melding om vedtak skal sendes samtidig
            som vedtak fattes{' '}
            <span style={{ whiteSpace: 'nowrap' }}>
              (
              <Link href="https://lovdata.no/nav/lov/1967-02-10/kapV/%C2%A724">forvaltningsloven § 24 første ledd</Link>
              )
            </span>
            . Vi har derfor ikke mulighet til å utsette brevutsendelsen.
          </BodyShort>
          <BodyShort spacing>
            Vi starter utsendelsen tidlig på dagen, slik at flest mulig unngår å få varsel fra Nav på kvelden.
          </BodyShort>
        </section>
        <section>
          <Heading level="3" size="medium" spacing>
            Sjekk at inntekten stemmer
          </Heading>
          <BodyShort spacing>
            Har du inntekt ved siden av uføretrygden, eller tror du får det neste år, bør du sjekke at inntekten vi har
            lagt til grunn stemmer med det du forventer å tjene.
          </BodyShort>
          <BodyShort spacing>
            Hvis inntekten vi har lagt til grunn ikke stemmer, kan du enkelt endre den i Inntektsplanleggeren. Du kan
            gjøre endringer helt fram til slutten av desember, slik at utbetalingen av uføretrygden blir riktig fra
            januar.
          </BodyShort>
          <Button
            as="a"
            href={leggTilPidHvisVeileder(env('LINK_INNTEKTSPLANLEGGER'), pid)}
            style={{ marginTop: '12px', marginBottom: '24px' }}
            variant="secondary"
          >
            Gå til Inntektsplanleggeren
          </Button>
          <BodyShort spacing>Inntektsplanleggeren er stengt mens vi sender ut brevene. </BodyShort>
        </section>
        <section>
          <Heading level="3" size="medium" spacing>
            Har du spørsmål om brevet?
          </Heading>
          <BodyShort spacing>
            Hvis du har spørsmål om brevet eller ønsker å snakke med oss, er det god tid til å ta kontakt fra mandag
            klokken 09.00 når våre veiledere er tilgjengelige. Du kan også ringe oss på telefon 55 55 33 33, hverdager
            mellom klokken 09.00 og 15.00.
          </BodyShort>
          <BodyShort spacing>
            Tjenestene for å sende melding til Nav på innloggede sider er oppe i helgen og kan brukes hvis du har
            spørsmål. Meldingene vil bli svart ut fortløpende når kontaktsenteret åpner igjen på mandag.
          </BodyShort>
        </section>
        <section>
          <VStack gap="space-12">
            <Heading level="3" size="medium" spacing>
              Se video: Inntektsplanleggeren
            </Heading>
            <iframe
              className="video"
              title="Inntektsplanleggeren på 1-2-3"
              src="https://play2.qbrick.com/qplayer/index.html?accountId=763558&mediaId=9bd4d650-a724-45ea-bd41-0d0f1fe20adf&configId=Enterprise"
              allowFullScreen={true}
            />
          </VStack>
          {/* @ts-expect-error ikke typet */}
          <skyra-survey slug="arbeids-og-velferdsetaten-nav/inntektsplanleggeren-video"></skyra-survey>
        </section>
      </VStack>
    </div>
  )
}
export default DesemberOmregning
