# ☀️ Weather is sweet

Aplicación del tiempo hecha con **Ionic + Angular** (versión web y Android con Capacitor).
Los datos vienen de la API de [OpenWeather](https://openweathermap.org/api) y cada tiempo se convierte
en un ambiente con su **Pokémon** (30 climas).

## Funcionalidades

- 🔍 Buscar el tiempo por **nombre de ciudad** (Geocoding API → coordenadas). Si hay varias ciudades con el mismo nombre se elige una de la lista.
- 📍 Tiempo de **mi ubicación actual** (Capacitor Geolocation: funciona en el navegador y en Android).
- 🕐 **Hoy**: tiempo actual y las **próximas horas**.
- 📅 **Próximos 4 días** (5 con el de hoy): predicción **cada 3 horas**. En el móvil cada día es un acordeón; en el ordenador, al pulsar un día se despliegan sus tramos.
- Datos de cada momento: temperatura, sensación, máxima y mínima, viento (velocidad, dirección y ráfagas), probabilidad y cantidad de lluvia, humedad, **icono** del cielo e **índice UV** con consejo de bronceador.
- Desplegables con más datos: presión, visibilidad, nubosidad, amanecer y atardecer, y **calidad del aire** (índice y seis contaminantes).
- ⭐ Lugares guardados y ajustes (idioma, aspecto del Pokémon, animaciones, abrir con mi ubicación).
- 🌍 **Multi-idioma** (español / inglés), se recuerda la elección. (EXTRA)
- 🗺️ **Mapa del tiempo con capas**: nubes, lluvia, temperatura, viento y presión sobre Leaflet. (EXTRA)

## Cómo ejecutarlo

Requisitos: Node 22 y, para Android, Android Studio (SDK) y Java 21.

```bash
npm install
```

1. Crea una API key gratis en <https://home.openweathermap.org/api_keys> (tarda un rato en activarse).
2. Pégala en `src/environments/environment.ts` (y en `environment.prod.ts`):

   ```ts
   apiKey: 'TU_API_KEY',
   ```

   > No subas tu clave al repositorio: deja el texto de ejemplo en lo que se commitea.

3. Arranca la versión web:

   ```bash
   ionic serve        # o: npm start
   ```

> **One Call 3.0** requiere suscribirse aparte (hay 1.000 llamadas gratis al día, pero pide tarjeta):
> <https://openweathermap.org/api/one-call-3>. La app **no la necesita**: si no está activa sigue
> funcionando con las APIs gratuitas y no vuelve a intentarla mientras esté abierta.

### Android

```bash
npm run build
npx cap sync android
npx cap open android      # abre Android Studio y se ejecuta desde ahí
```

También se puede generar el APK por línea de comandos: `cd android && ./gradlew assembleDebug`.

### Tests y calidad

```bash
npm test               # pruebas unitarias (utilidades) y e2e
npm run lint           # ESLint + Prettier
```

## APIs de OpenWeather usadas

Todas las peticiones salen del `HttpClient` de Angular dentro de un servicio y devuelven `Observable`.

| API | Para qué | Servicio |
|---|---|---|
| [Geocoding](https://openweathermap.org/api/geocoding-api) `/geo/1.0/direct` y `/reverse` | Ciudad → coordenadas y coordenadas → nombre | `GeocodingService` |
| [5 day / 3 hour forecast](https://openweathermap.org/forecast5) `/data/2.5/forecast` | Tramos de 3 horas de hoy y los días siguientes (**la única obligatoria**) | `PrevisionService` |
| [Current weather](https://openweathermap.org/current) `/data/2.5/weather` | Tiempo de ahora, presión, visibilidad, nubes, amanecer y atardecer | `PrevisionService` |
| [Air pollution](https://openweathermap.org/api/air-pollution) `/data/2.5/air_pollution` | Calidad del aire | `PrevisionService` |
| [UV Index](https://openweathermap.org/api/uvi) `/data/2.5/uvi` y `/uvi/forecast` | Índice UV de hoy y de los días siguientes | `PrevisionService` |
| [One Call 3.0](https://openweathermap.org/api/one-call-3) `/data/3.0/onecall` | Opcional: hora a hora y resumen diario (si hay suscripción) | `PrevisionService` |
| [Weather maps](https://openweathermap.org/api/weathermaps) `tile.openweathermap.org` | Capas del mapa | `PanelMapaComponent` |

`PrevisionService.obtener` lanza todas las peticiones a la vez con `forkJoin`. Las opcionales pasan por
`opcional()`, que con `catchError` devuelve `null` si fallan, así que la app sigue sin ese dato en vez de romperse.

## Arquitectura: Atomic Design

```
src/app/
├── components/
│   ├── atoms/        weather-icon · temperature · uv-badge · metric · status-message · pokemon · efectos-clima
│   ├── molecules/    search-form · location-button · language-selector · city-list · hourly-item
│   │                 current-metrics · detalles-tiempo · tarjeta-pokemon · cabecera-ventana
│   │                 panel-lugares · panel-ajustes
│   ├── organisms/    barra-tiempo · hero-tiempo · escena-clima · proximas-horas · hourly-forecast
│   │                 daily-forecast · panel-mapa
│   └── templates/    weather-template (estructura de la pantalla, sin datos)
├── pages/            tiempo (la única pantalla; lugares, ajustes y mapa son ventanas)
├── services/         geocoding · ubicacion · prevision · idioma · ajustes · lugares
├── pipes/            traducir · fecha
├── data/             los 30 climas
├── i18n/             textos en cada idioma
├── models/           interfaces de TypeScript
└── utils/            funciones puras (conversiones, iconos, nivel UV, qué clima toca)
```

Cada componente tiene sus tres ficheros (`.ts`, `.html` y `.scss`).

| Nivel | Qué es | Ejemplo |
|---|---|---|
| Átomo | Pieza mínima, sin lógica de negocio | `app-temperature`, `app-weather-icon` |
| Molécula | Varios átomos con una función | `app-hourly-item` (hora + icono + temperatura + lluvia + viento) |
| Organismo | Sección completa de la pantalla | `app-daily-forecast`, `app-hero-tiempo` |
| Plantilla | Reparto de huecos de la pantalla (`ng-content`) | `app-weather-template` |
| Página | Plantilla con datos reales | `TiempoPage` |

### Lo visto en clase y dónde se usa

- **Componentes con `input()` / `output()`**: todos los de abajo reciben datos y avisan con eventos; solo la página y los servicios saben de dónde salen los datos.
- **Servicios con `HttpClient`** que devuelven `Observable` y se consumen con `subscribe({ next, error })`. La petición en curso se guarda en una `Subscription` y se cancela con `unsubscribe()` si se elige otra ciudad.
- **Signals y `computed`** para el estado (ciudad, previsión, ajustes) y lo que se calcula de él (el clima, los textos).
- **Control de flujo** `@if` / `@for` en las plantillas.
- **Ciclo de vida**: `ngOnInit` en la página (carga la ciudad al abrir) y `ngAfterViewInit` / `ngOnDestroy` en el mapa (crear y destruir Leaflet).
- **Pipes propios** (`traducir`, `fecha`) y `DecimalPipe` de Angular.
- **`ng-content`** en la plantilla para colocar el paisaje y los datos.
- **Reactive Forms** (`FormGroup`, `FormControl` y `Validators`) en el buscador de ciudades.
- **Routing** con carga perezosa de la página (`loadComponent`).
- **SCSS** con variables (`_colores.scss`) y mixins (`_mixins.scss`) compartidos.
- **TypeScript** tipado: interfaces para todas las respuestas de la API (`models/tiempo.model.ts`).

### Decisiones

- Las fechas se guardan ya en **hora local de la ciudad** (con el desfase de la API) y se muestran con el `FechaPipe`.
- Textos propios (`IdiomaService` + `TraducirPipe`) en vez de una librería: solo hay dos idiomas y así es fácil de leer. Para añadir uno se copia un bloque en `i18n/textos.ts`.
- Iconos con **ionicons** (se pintan sin internet y se les puede cambiar el color).
- El mapa es una ventana (`ion-modal`) sobre el tiempo, no otra pantalla.
- Los lugares guardados, la última ciudad y los ajustes se guardan en el dispositivo (`localStorage`).

## Pokémon y climas

El tiempo de OpenWeather se convierte en uno de **30 climas** (`src/app/data/climas.ts`). Cada clima tiene su Pokémon,
su cielo, sus efectos animados y un sentimiento. La regla que elige el clima está en `src/app/utils/clima.util.ts`
(usa el `id` de la condición, la temperatura, el viento y si es de noche) y tiene tests.

- **Móvil**: paisaje arriba y hoja de datos debajo.
- **Ordenador**: un solo fondo con la hora y la temperatura en grande, las próximas horas a la derecha y los días
  siguientes abajo. En pantallas grandes todo escala con la pantalla.
- Los dibujos salen de [PokeAPI/sprites](https://github.com/PokeAPI/sprites), así que hace falta internet para verlos.
  Los Pokémon son de Nintendo: uso solo educativo.

## Diseño

El diseño previo está en [`docs/diseno/`](docs/diseno):

- `opciones/`: los 9 estilos que se probaron (`galeria.html` los junta).
- `propuesta/`: la propuesta elegida, en móvil y ordenador.
- `app/`: capturas de la aplicación terminada.
- [Figma](https://www.figma.com/design/n3vK8aV8jjGvmMPEPcfHMS): variables de color, tipografía, los 30 climas, componentes por Atomic Design y las pantallas de móvil y escritorio.

## Commits

Formato [Conventional Commits](https://www.conventionalcommits.org/): `tipo: descripción corta`

| Tipo | Uso |
|---|---|
| `feat` | Funcionalidad nueva |
| `fix` | Arreglo de un fallo |
| `refactor` | Cambio de código que no cambia lo que se ve |
| `test` | Pruebas |
| `docs` | Documentación |
| `chore` | Configuración y dependencias |
