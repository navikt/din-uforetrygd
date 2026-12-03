# Skyra-undersøkelser

Av og til er det behov for å legge til Skyra-undersøkelser. Om det er undersøkelser som ikke er inline trenger man ikke kodeendringer. Da bestemmer man hvor de skal dukke opp direkte i Skyra.

Skal undersøkelsen legges inline, må man legge til en `skyra-survey`-tag som følger:

```html
{/* @ts-expect-error ikke typet */}
 <skyra-survey slug="arbeids-og-velferdsetaten-nav/<slug>"></skyra-survey>
```

Sluggen får du av de som har laget undersøkelsen i Skyra.
