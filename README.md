# Weather is sweet

App del tiempo hecha con Ionic y Angular. Tiene versión web y versión Android (esta con Capacitor).
Los datos vienen de la API de [OpenWeather](https://openweathermap.org/api).

## Funcionalidades

- Buscar el tiempo por nombre de ciudad con la Geocoding API (ciudad -> coordenadas). Si OpenWeather devuelve varias ciudades con el mismo nombre, se muestran en una lista para elegir.
- Tiempo de mi ubicación actual con Capacitor Geolocation; funciona en el navegador y en Android.
- Hoy: tiempo actual y predicción hora a hora.
- Próximos 4 días (5 contando hoy): la predicción va cada 3 horas y cada día es un acordeón que se abre para ver sus tramos.
- Datos de cada momento: temperatura, sensación, viento (velocidad, dirección y ráfagas), probabilidad y cantidad de lluvia, humedad, icono del cielo (sol, nubes, lluvia, nieve, tormenta...) e índice UV con consejo de crema solar.
- Dos idiomas, español e inglés, y se recuerda cuál se eligió. Lo hicimos como extra.
- Mapa del tiempo con capas (nubes, lluvia, temperatura, viento y presión) sobre Leaflet. También fue un extra.

## Cómo se ejecuta

Requisitos: Node 20 o superior. Para Android, Android Studio (con el SDK) y Java 21.

```bash
npm install
```

1. Sacar una API key gratis en <https://home.openweathermap.org/api_keys>.
2. Pegarla en `src/environments/environment.ts` (y en `environment.prod.ts`):

   ```ts
   apiKey: 'TU_API_KEY',
   ```

3. Arrancar la versión web:

   ```bash
   ionic serve        # o: npm start
   ```

La API One Call 3.0 hay que contratarla aparte (tiene 1.000 llamadas gratis al día, pero pide tarjeta):
<https://openweathermap.org/api/one-call-3>. Si no está activa, la app tira de la predicción de
5 días / 3 horas y avisa de que no hay índice UV.

### Android

```bash
npm run build
npx cap sync android
npx cap open android      # abre Android Studio y desde ahí se lanza
```

El APK también se puede generar por consola: `cd android && ./gradlew assembleDebug`.

### Tests

```bash
npm test
```

## APIs de OpenWeather usadas

| API | Para qué | Servicio |
|---|---|---|
| [Geocoding](https://openweathermap.org/api/geocoding-api) `/geo/1.0/direct` y `/reverse` | Ciudad -> coordenadas y coordenadas -> nombre | `GeocodingService` |
| [One Call 3.0](https://openweathermap.org/api/one-call-3) `/data/3.0/onecall` | Tiempo actual, hora a hora de hoy, resumen diario e índice UV | `PrevisionService` |
| [5 day / 3 hour forecast](https://openweathermap.org/api/forecast5) `/data/2.5/forecast` | Tramos de 3 horas de los días siguientes | `PrevisionService` |
| [Weather maps](https://openweathermap.org/api/weathermaps) `tile.openweathermap.org` | Capas del mapa | `MapaPage` |

One Call 3.0 solo da horas sueltas durante 48 h y no tiene tramos de 3 horas, así que lo mezclamos con
la API de 5 días / 3 horas: hoy sale de One Call (cada hora) y el resto de días del forecast (cada 3 horas).

## Arquitectura: Atomic Design

```
src/app/
├── components/
│   ├── atoms/        weather-icon · temperature · uv-badge · metric · status-message
│   ├── molecules/    search-form · location-button · language-selector · city-list
│   │                 hourly-item · current-metrics
│   ├── organisms/    app-header · current-weather · hourly-forecast · daily-forecast
│   └── templates/    weather-template (estructura de la pantalla, sin datos)
├── pages/            tabs · tiempo · mapa
├── services/         geocoding · ubicacion · prevision · idioma
├── pipes/            traducir · fecha
├── i18n/             textos en cada idioma
├── models/           interfaces de TypeScript
└── utils/            funciones puras (conversiones, iconos, nivel UV)
```

| Nivel | Qué es | Ejemplo |
|---|---|---|
| Átomo | Pieza mínima, sin lógica de negocio | `app-temperature`, `app-weather-icon` |
| Molécula | Varios átomos con una función | `app-hourly-item` (hora + icono + temperatura + lluvia + viento) |
| Organismo | Sección completa de la pantalla | `app-daily-forecast` |
| Plantilla | Reparto de huecos de la pantalla | `app-weather-template` |
| Página | Plantilla con datos reales | `TiempoPage`, `MapaPage` |

### Decisiones

- Componentes standalone y signals (`signal`, `input()`, `output()`, `computed`) en vez de módulos.
- Los componentes de abajo (átomos y moléculas) solo reciben datos con `input()` y avisan con `output()`; los servicios y el estado viven en las páginas.
- `PrevisionService` guarda la ciudad y la previsión en signals para compartirlas entre la pestaña de tiempo y la del mapa (el mapa se centra en la ciudad elegida).
- Las fechas se guardan ya en hora local de la ciudad (aplicando el desfase que da la API) y se enseñan con el `FechaPipe`.
- Estilos en SCSS: variables (`_colores.scss`) y mixins (`_mixins.scss`) compartidos.
- Los textos son propios (`IdiomaService` + `TraducirPipe`) en vez de una librería. Solo hay dos idiomas y así se lee mejor; para añadir uno se copia un bloque en `i18n/textos.ts`.
- Iconos del tiempo con ionicons (se pintan sin internet y se les puede cambiar el color).

## Pokémon y climas

Cada tiempo de OpenWeather se traduce a uno de los 30 climas de `src/app/data/climas.ts`. Cada clima tiene su Pokémon, su cielo, sus efectos animados y un sentimiento. La regla para elegir clima está en `src/app/utils/clima.util.ts` (mira el id de la condición, la temperatura, el viento y si es de noche) y tiene tests.

- El botón de la ciudad abre el selector de lugares: buscar, usar mi ubicación o tirar de los guardados. La estrella guarda el sitio.
- La rueda dentada abre los ajustes: idioma, aspecto del Pokémon (arte o pixel), animaciones y arrancar con mi ubicación.
- En móvil se ve el paisaje arriba y la hoja de datos abajo. En ordenador hay un solo fondo con la hora y la temperatura en grande, las horas de hoy a la derecha y los 4 días siguientes con su máxima y mínima abajo.
- Los dibujos salen de [PokeAPI/sprites](https://github.com/PokeAPI/sprites), así que hace falta internet para verlos. Los Pokémon son de Nintendo; esto es solo un uso educativo.
- En `docs/diseno/app/` hay capturas de la app.

## Diseño

El diseño previo está en `docs/diseno/`: las pruebas de estilo están en `opciones/` (`galeria.html` las junta) y la propuesta final en `propuesta/`.

## Commits

Formato [Conventional Commits](https://www.conventionalcommits.org/): `tipo: descripción corta`

| Tipo | Uso |
|---|---|
| `feat` | Funcionalidad nueva |
| `fix` | Arreglo de un fallo |
| `test` | Pruebas |
| `docs` | Documentación |
| `chore` | Configuración y dependencias |
