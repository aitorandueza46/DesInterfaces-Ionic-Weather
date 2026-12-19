# ☀️ Weather is sweet

Aplicación del tiempo hecha con **Ionic + Angular** (versión web y Android con Capacitor).
Los datos vienen de la API de [OpenWeather](https://openweathermap.org/api).

## Funcionalidades

- 🔍 Buscar el tiempo por **nombre de ciudad** (Geocoding API → coordenadas). Si hay varias ciudades con el mismo nombre se elige una de la lista.
- 📍 Tiempo de **mi ubicación actual** (Capacitor Geolocation: funciona en el navegador y en Android).
- 🕐 **Hoy**: tiempo actual + predicción **hora a hora**.
- 📅 **Próximos 4 días** (5 con el de hoy): predicción **cada 3 horas**. Cada día es un acordeón que se abre para ver sus tramos.
- Datos de cada momento: temperatura, sensación, viento (velocidad, dirección y ráfagas), probabilidad y cantidad de lluvia, humedad, **icono** del cielo (sol, nubes, lluvia, nieve, tormenta…) e **índice UV** con consejo de bronceador.
- 🌍 **Multi-idioma** (español / inglés), se recuerda la elección. (EXTRA)
- 🗺️ **Mapa del tiempo con capas**: nubes, lluvia, temperatura, viento y presión sobre Leaflet. (EXTRA)

## Cómo ejecutarlo

Requisitos: Node 20+ y, para Android, Android Studio (SDK) y Java 21.

```bash
npm install
```

1. Crea una API key gratis en <https://home.openweathermap.org/api_keys>.
2. Pégala en `src/environments/environment.ts` (y en `environment.prod.ts`):

   ```ts
   apiKey: 'TU_API_KEY',
   ```

3. Arranca la versión web:

   ```bash
   ionic serve        # o: npm start
   ```

> **One Call 3.0** requiere suscribirse (hay 1.000 llamadas gratis al día, pero pide tarjeta):
> <https://openweathermap.org/api/one-call-3>. Si no está activa, la app sigue funcionando con
> la predicción de 5 días / 3 horas y avisa de que no hay índice UV.

### Android

```bash
npm run build
npx cap sync android
npx cap open android      # abre Android Studio y se ejecuta desde ahí
```

También se puede generar el APK por línea de comandos: `cd android && ./gradlew assembleDebug`.

### Tests

```bash
npm test
```

## APIs de OpenWeather usadas

| API | Para qué | Servicio |
|---|---|---|
| [Geocoding](https://openweathermap.org/api/geocoding-api) `/geo/1.0/direct` y `/reverse` | Ciudad → coordenadas y coordenadas → nombre | `GeocodingService` |
| [One Call 3.0](https://openweathermap.org/api/one-call-3) `/data/3.0/onecall` | Tiempo actual, hora a hora de hoy, resumen diario e índice UV | `PrevisionService` |
| [5 day / 3 hour forecast](https://openweathermap.org/forecast5) `/data/2.5/forecast` | Tramos de 3 horas de los días siguientes | `PrevisionService` |
| [Weather maps](https://openweathermap.org/api/weathermaps) `tile.openweathermap.org` | Capas del mapa | `MapaPage` |

One Call 3.0 solo da horas sueltas durante 48 h y no tiene tramos de 3 horas, por eso se combina con la
API de 5 días / 3 horas: **hoy** sale de One Call (cada hora) y **el resto** de los días del forecast (cada 3 horas).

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

- **Standalone components** y **signals** (`signal`, `input()`, `output()`, `computed`) en lugar de módulos.
- Los componentes de abajo (átomos y moléculas) solo reciben datos por `input()` y avisan con `output()`; los servicios y el estado viven en las páginas.
- `PrevisionService` guarda la ciudad y la previsión en signals para compartirlas entre la pestaña *Tiempo* y la del *Mapa* (el mapa se centra en la ciudad elegida).
- Las fechas se guardan ya en **hora local de la ciudad** (con el desfase de la API) y se muestran con el `FechaPipe`.
- Estilos en **SCSS**: variables (`_colores.scss`) y mixins (`_mixins.scss`) compartidos.
- Textos propios (`IdiomaService` + `TraducirPipe`) en vez de una librería: solo hay dos idiomas y así es fácil de leer. Para añadir uno se copia un bloque en `i18n/textos.ts`.
- Iconos del tiempo con **ionicons** (se pintan sin internet y se les puede cambiar el color).

## Pokémon y climas

El tiempo de OpenWeather se convierte en uno de **30 climas** (`src/app/data/climas.ts`). Cada clima tiene su Pokémon,
su cielo, sus efectos animados y un sentimiento. La regla que elige el clima está en `src/app/utils/clima.util.ts`
(usa el `id` de la condición, la temperatura, el viento y si es de noche) y tiene tests.

- **Lugares**: el botón de la ciudad abre el selector (buscar, usar mi ubicación, lugares guardados). La estrella guarda el lugar.
- **Ajustes** (rueda dentada): idioma, aspecto del Pokémon (arte o pixel), animaciones y abrir con mi ubicación.
- **Móvil**: paisaje arriba y hoja de datos debajo. **Ordenador**: un solo fondo con la hora y la temperatura en grande,
  las horas de hoy a la derecha y los 4 días siguientes (máxima y mínima) abajo.
- Los dibujos salen de [PokeAPI/sprites](https://github.com/PokeAPI/sprites), así que hace falta internet para verlos.
  Los Pokémon son de Nintendo: uso solo educativo.
- Capturas de la app en `docs/diseno/app/`.

## Diseño

El diseño previo (Figma / bocetos) irá en `docs/diseno/`.

## Commits

Formato [Conventional Commits](https://www.conventionalcommits.org/): `tipo: descripción corta`

| Tipo | Uso |
|---|---|
| `feat` | Funcionalidad nueva |
| `fix` | Arreglo de un fallo |
| `test` | Pruebas |
| `docs` | Documentación |
| `chore` | Configuración y dependencias |
