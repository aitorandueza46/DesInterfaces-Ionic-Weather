# Notas de diseño

## Lo que probamos

Antes de ponernos con la app hicimos cuatro maquetas de la pantalla del tiempo. Todas usan el
mismo caso (Pamplona, lluvia, 9 grados, Lugia) para poder comparar solo el estilo:

- Aventura pixel: muy reconocible y divertida, pero los bordes y la fuente de ordenador
  antiguo hacen que los datos se lean peor en el móvil.
- Carta de criatura: queda bien como ficha de Lugia, aunque para consultar la previsión
  parece más un coleccionable que una app del tiempo.
- Cristal y cielo: los paneles translúcidos son bonitos con fondo despejado o lluvia, pero
  con cielos oscuros (tormenta, humo, noche) se pierden los contrastes.
- Escena con paisaje: es la que más gustó. El fondo cambia con el clima, el Pokémon y la
  temperatura se ven a la primera y los datos quedan en una hoja clara debajo.

Los HTML de `opciones/` son bocetos sueltos: sirven para enseñar la idea, no son pantallas
de la aplicación.

## Qué dirección cogemos

La propuesta final parte de la escena con paisaje y la combina con el aspecto de juego:
Pokémon de PokeAPI (arte oficial o sprite pixelado, según el gusto), cielo y colores propios
para cada clima y la hoja de datos con las métricas, la previsión por horas y los días.

La idea es que el móvil tenga la escena arriba y la hoja debajo, y que en el ordenador la
escena ocupe toda la pantalla con los lugares a la izquierda y los días a la derecha.
Habrá que cuidar que se lean bien los climas oscuros y que la letra no compita con el fondo.

El catálogo empieza con nueve climas de muestra para enseñar el abanico de colores y luego
se amplía a los treinta que usa la app. Cada clima tendrá su Pokémon, su cielo y sus efectos.

## En la app terminada

En el ordenador las próximas horas quedaron a la derecha, los días siguientes abajo y los lugares
en una ventana que se abre desde arriba. Las capturas están en `app/`.
