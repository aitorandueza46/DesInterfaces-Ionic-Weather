# Weather is sweet

App del tiempo hecha con Ionic y Angular, con versión web y versión Android (Capacitor).
Los datos salen de la API de [OpenWeather](https://openweathermap.org/api) y cada tiempo se
convierte en uno de los 30 climas de la app, cada uno con su Pokémon.

## Funcionalidades

- Buscar el tiempo por nombre de ciudad con la Geocoding API (ciudad -> coordenadas). Si hay varias ciudades con el mismo nombre, salen en una lista para elegir una.
- Tiempo de mi ubicación actual con Capacitor Geolocation; funciona en el navegador y en Android.
- Hoy: tiempo actual y las próximas horas, cada 3 horas (ver la nota de abajo).
- La primera vez abre en Pamplona, que ya viene guardada como favorita.
- Próximos 4 días (5 con hoy): la predicción va cada 3 horas. En el móvil cada día es un acordeón; en el ordenador, al pinchar un día se abren sus tramos.
- Datos de cada momento: temperatura, sensación, máxima y mínima, viento (velocidad, dirección y ráfagas), probabilidad y cantidad de lluvia, humedad, icono del cielo e índice UV con consejo de crema.
- Desplegables con más datos: presión, visibilidad, nubosidad, amanecer y atardecer, y calidad del aire (el índice y seis contaminantes).
- Lugares guardados y ajustes (idioma, aspecto del Pokémon, animaciones, arrancar con mi ubicación).
- Español e inglés, recordando la elección. Es un extra.
- Mapa del tiempo con capas de nubes, lluvia, temperatura, viento y presión sobre Leaflet. También es un extra.

> **Nota sobre las horas:** el enunciado pide el tiempo de hoy cada hora, pero la app lo muestra cada
> 3 horas porque la predicción hora a hora de OpenWeather es de pago. Solo usamos las APIs gratuitas.

## Cómo se ejecuta

Requisitos: Node 22 o superior. Para Android, Android Studio (con el SDK) y Java 21.

```bash
npm install
```

1. Sacar una API key gratis en <https://home.openweathermap.org/api_keys> (tarda un poco en activarse).
2. Pegarla en `src/environments/environment.ts` (y en `environment.prod.ts`):

   ```ts
   apiKey: 'TU_API_KEY',
   ```

   Ojo: la clave no se sube al repositorio; en lo que se commitea tiene que quedar el texto de ejemplo.

3. Arrancar la versión web:

   ```bash
   ionic serve        # o: npm start
   ```

### Android

```bash
npm run build
npx cap sync android
npx cap open android      # abre Android Studio y desde ahí se lanza
```

El APK también se puede generar por consola: `cd android && ./gradlew assembleDebug`.

### Calidad

```bash
npm run lint           # ESLint + Prettier
```

## APIs de OpenWeather usadas

Todo se pide con el `HttpClient` de Angular desde un servicio.

| API                                                                                      | Para qué                                                           | Servicio           |
| ---------------------------------------------------------------------------------------- | ------------------------------------------------------------------ | ------------------ |
| [Geocoding](https://openweathermap.org/api/geocoding-api) `/geo/1.0/direct` y `/reverse` | Ciudad -> coordenadas y coordenadas -> nombre                      | `GeocodingService` |
| [5 day / 3 hour forecast](https://openweathermap.org/api/forecast5) `/data/2.5/forecast` | Tramos de 3 horas de hoy y de los días siguientes                  | `PrevisionService` |
| [Current weather](https://openweathermap.org/api/current) `/data/2.5/weather`            | Tiempo de ahora, presión, visibilidad, nubes, amanecer y atardecer | `PrevisionService` |
| [Air pollution](https://openweathermap.org/api/air-pollution) `/data/2.5/air_pollution`  | Calidad del aire                                                   | `PrevisionService` |
| [UV Index](https://openweathermap.org/api/uvi) `/data/2.5/uvi` y `/uvi/forecast`         | Índice UV de hoy y de los días siguientes                          | `PrevisionService` |
| [Weather maps](https://openweathermap.org/api/weathermaps) `tile.openweathermap.org`     | Capas del mapa                                                     | `MapaPage`         |

`PrevisionService.cargar` hace una petición por dato y guarda cada respuesta en una signal. `prevision` es un `computed` que las junta cuando llegan.

## Arquitectura: Atomic Design

```
src/app/
├── components/
│   ├── atoms/        weather-icon · temperature · uv-badge · metric · status-message · efectos-clima
│   ├── molecules/    search-form · hourly-item · current-metrics · detalles-tiempo
│   │                 cabecera-ventana · panel-ajustes
│   ├── organisms/    barra-tiempo · hero-tiempo · escena-clima · hourly-forecast · daily-forecast
│   └── templates/    weather-template (estructura de la pantalla, sin datos)
├── pages/            tiempo · lugares · mapa
├── services/         geocoding · prevision · idioma · ajustes
├── data/             los 30 climas y la regla que elige cuál toca
├── i18n/             textos en cada idioma
└── models/           interfaces de TypeScript
```

### Rutas

| Ruta             | Pantalla                                |
| ---------------- | --------------------------------------- |
| `/tiempo`        | El tiempo de la ciudad                  |
| `/tiempo/buscar` | Buscar ciudad, mi ubicación y favoritos |
| `/tiempo/mapa`   | Mapa con capas                          |

Las dos últimas son rutas hijas: se ven como ventanas sobre el tiempo, que sigue cargado debajo, y el botón atrás las cierra.

Cada componente tiene sus tres ficheros (`.ts`, `.html` y `.scss`).

| Nivel     | Qué es                                              | Ejemplo                                                          |
| --------- | --------------------------------------------------- | ---------------------------------------------------------------- |
| Átomo     | Pieza mínima, sin lógica de negocio                 | `app-temperature`, `app-weather-icon`                            |
| Molécula  | Varios átomos con una función                       | `app-hourly-item` (hora + icono + temperatura + lluvia + viento) |
| Organismo | Sección completa de la pantalla                     | `app-daily-forecast`, `app-hero-tiempo`                          |
| Plantilla | Reparto de huecos de la pantalla (con `ng-content`) | `app-weather-template`                                           |
| Página    | Plantilla con datos reales                          | `TiempoPage`, `LugaresPage`, `MapaPage`                          |

### Recursos de Angular que usamos

Cada dato sale siempre de un servicio. Las secciones de la pantalla (paisaje, barra, temperatura grande, métricas, detalles y próximos días) leen con `inject()` lo que necesitan de `PrevisionService` y `AjustesService`. Las piezas que se repiten (temperatura, icono, una hora...) no pueden saber cuál de todas son, así que su sección se lo pasa con `input()`, y avisan con `output()`. La plantilla coloca el paisaje y los datos con `ng-content`, y en el HTML usamos `@if` y `@for`.

Los servicios piden datos con `HttpClient`, que devuelve un `Observable` que consumimos con `subscribe`. El estado (respuestas, ajustes) está en signals y lo que se calcula a partir de él (la previsión, el clima) en `computed`. El buscador es un Reactive Form con `FormGroup`, `FormControl` y `Validators`, y las tres páginas entran por routing (`app.routes.ts`).

La página del tiempo carga la ciudad en `ngOnInit`, y el mapa crea Leaflet cuando su ventana ya está pintada y lo destruye en `ngOnDestroy`. Los textos y las fechas se piden con métodos de `IdiomaService` (`idiomas.texto('viento')`, `idiomas.hora(fecha)`). Los estilos están en SCSS con variables (`_colores.scss`) y mixins (`_mixins.scss`) compartidos. Los datos de la app (ciudad, tiempo y día) están tipados con interfaces en `models/tiempo.model.ts`; las respuestas de la API se leen como `any`.

### Decisiones

- Las fechas se guardan ya en hora local de la ciudad (aplicando el desfase que da la API) y se enseñan con los métodos de `IdiomaService`.
- Los textos son propios (`IdiomaService`) en vez de una librería. Solo hay dos idiomas y así se lee mejor; para añadir uno se copia un bloque en `i18n/textos.ts`.
- Iconos con ionicons (se pintan sin internet y se les puede cambiar el color).
- Buscar y el mapa tienen su ruta, pero se ven como ventanas (`ion-modal`) para no perder de vista el tiempo.
- Solo se separa en componente lo que se repite o tiene lógica propia; lo que era un trozo de HTML usado una vez está en su página.
- Los lugares guardados, la última ciudad y los ajustes se quedan en el dispositivo (`localStorage`).

## Pokémon y climas

Cada tiempo de OpenWeather se traduce a uno de los 30 climas (`src/app/data/climas.ts`). Cada clima tiene su Pokémon, su cielo y sus efectos animados. El código de los efectos (`efectos-clima`) está hecho con IA. La regla que elige el clima está en el mismo fichero (`elegirClima`: mira el id de la condición, la temperatura, el viento y si es de noche).

- En móvil el paisaje va arriba y la hoja de datos debajo.
- En ordenador hay un solo fondo con la hora y la temperatura en grande, las próximas horas a la derecha y los días siguientes abajo. En pantallas grandes todo escala con la pantalla.
- Los dibujos salen de [PokeAPI/sprites](https://github.com/PokeAPI/sprites), así que hace falta internet para verlos. Los Pokémon son de Nintendo; esto es solo un uso educativo.

## Diseño

El diseño previo está en [`docs/diseno/`](docs/diseno):

- `opciones/`: las 4 pruebas de estilo que probamos (`galeria.html` las junta).
- `decisiones.md`: notas de por qué elegimos esa dirección.
- `propuesta/`: la propuesta elegida, en móvil y ordenador.
- `app/`: capturas de la aplicación terminada.
- [Figma](https://www.figma.com/design/n3vK8aV8jjGvmMPEPcfHMS): variables de color, tipografía, los 30 climas, componentes por Atomic Design y las pantallas de móvil y escritorio.

## Commits

Formato [Conventional Commits](https://www.conventionalcommits.org/): `tipo: descripción corta` y debajo, si hace falta, qué se ha cambiado y por qué.

| Tipo       | Uso                                         |
| ---------- | ------------------------------------------- |
| `feat`     | Funcionalidad nueva                         |
| `fix`      | Arreglo de un fallo                         |
| `refactor` | Cambio de código que no cambia lo que se ve |
| `style`    | Formato del código                          |
| `test`     | Pruebas                                     |
| `docs`     | Documentación                               |
| `chore`    | Configuración y dependencias                |
