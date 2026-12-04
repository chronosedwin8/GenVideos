# Ficha · ¿Cómo calcular la altura de un avión desde dos puntos en la Tierra?

- **Canal:** los-atemporales · **Tipo:** ciencia · **Temporada:** 9 · Trigonometría (3 de 4)
- **Publicación:** mié 28 abr 2027, 4:00 p. m. · **Para niños:** no (bachillerato, 10.º a 11.º) · **Estilo:** blueprint
- **Objetivo:** aplicar la triangulación y las razones trigonométricas para hallar distancias y alturas a partir de mediciones angulares.
- **Palabras clave:** triangulación, altura de un avión trigonometría, ángulos de elevación dos observadores, ley de senos, problemas de trigonometría

## Observación técnica de Edwin (obligatoria)
- Se usa una **triangulación desde dos puntos de observación**. **No** se dice que los pilotos calculen así la altura: en la práctica se usan
  el altímetro barométrico, el radioaltímetro y el GPS, y el transpondedor la transmite (ADS-B).

## Cuentas verificadas (Python, 30 nov 2026)
- Observadores en lados opuestos, a una distancia d: h = d / (cot α + cot β).
  - d = 16 km, α = 45°, β = 60° → h ≈ **10,1 km**. Con la ley de senos da lo mismo: AP = d · sen β / sen(α + β) y h = AP · sen α = 10,14 km.
  - d = 2 km, 45° y 60° → h ≈ 1,27 km (un avión que se acerca a aterrizar, o un dron alto).
- Observadores del mismo lado: h = d / (cot α − cot β). Con d = 4 km, 40° y 60° → 6,5 km.
- Reto: d = 10 km, 45° y 45° → h = **5 km**. Distractor: 10 · sen 45° ≈ 7,1 km.
- Un avión a ~900 km/h avanza ~250 m por segundo, así que las medidas deben tomarse al mismo tiempo.

## Hechos verificados (fuentes)
1. Triangulación y ley de senos. Fuente: https://es.khanacademy.org/math/trigonometry/trig-with-general-triangles
2. Snellius midió entre 1615 y 1617 la distancia entre Alkmaar y Bergen op Zoom (Países Bajos) con una cadena de unos 33 triángulos, y la publicó en
   *Eratosthenes Batavus* (1617). Fuente: https://www.britannica.com/biography/Willebrord-Snell
3. Los aviones miden su altitud con altímetros barométricos y radioaltímetros y la transmiten con el transpondedor (ADS-B).
   Fuente: https://www.faa.gov/air_traffic/technology/adsb
4. Flightradar24 recibe ADS-B y, para aviones sin ADS-B, usa **multilateración (MLAT)**: calcula la posición con la diferencia de tiempos en varios receptores.
   Fuente: https://www.flightradar24.com/how-it-works
5. **Caso actual:** Flightradar24 registró el **23 jul 2026** un récord de **153.359 vuelos comerciales** en un solo día.
   Fuentes: https://aviationnews.eu/news/2026/07/global-commercial-aviation-hits-historic-single-day-record-with-153359-flights-tracked-worldwide/ ·
   https://airwaysmag.com/new-post/flightradar24-record-commercial-flights-july-2026

## Errores comunes
1. Usar un solo ángulo sin conocer la distancia horizontal.
2. No medir los dos ángulos al mismo tiempo.
3. Usar seno en vez de tangente (o confundir cot α + cot β con cot α − cot β según dónde estén los observadores).

## Aporte de Edwin (confirmado por Edwin, 30 nov 2026)
- Lo practica con un dron o una cometa en la cancha del colegio, con dos grupos en los extremos. El primer intento siempre falla porque cada grupo
  mide cuando quiere. Desde entonces, cuentan «tres, dos, uno» por el celular, y el dron muestra su altura para comprobar.

## Invitado histórico
- Willebrord Snellius (Leiden, 1615), con una cadena de medir y un cuadrante.

## Estilo blueprint
- Dos observadores, el avión, la base d, los ángulos α y β y la altura h con cotas. Triángulo con la ley de senos. Cajetín «PLANO 01/12».

## Fotos
- Un avión comercial a gran altura con estela.
- Un cuadrante o teodolito antiguo.
- Una antena receptora de ADS-B en un techo.

## Shorts (2)
1. «Calcula la altura de un avión con dos ángulos ✈️ #shorts»
2. «153 359 vuelos en un día: récord de 2026 #shorts»

## SEO
- Título: **¿Cómo calcular la altura de un avión desde dos puntos en la Tierra?**
- Playlist: Trigonometría en el mundo real
