// Datos de ejemplo y ayudas comunes a todas las maquetas (?w=lluvia|calor|nieve|tormenta|sol)
const BASE = 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/';
const SPR = {
  art: (id) => BASE + 'other/official-artwork/' + id + '.png',
  home: (id) => BASE + 'other/home/' + id + '.png',
  ani: (id) => BASE + 'versions/generation-v/black-white/animated/' + id + '.gif',
  g5: (id) => BASE + 'versions/generation-v/black-white/' + id + '.png',
  back: (id) => BASE + 'versions/generation-v/black-white/back/' + id + '.png',
  g3: (id) => BASE + 'versions/generation-iii/emerald/' + id + '.png',
  g2: (id) => BASE + 'versions/generation-ii/crystal/' + id + '.png',
};
const H = (base, iconos, probs) =>
  ['11:00', '12:00', '13:00', '14:00', '15:00', '16:00', '17:00', '18:00'].map((h, i) => [h, iconos[i % iconos.length], base + [0, 1, 1, 2, 2, 1, 0, -1][i], probs[i % probs.length]]);
const CLIMAS = {
  lluvia: {
    ciudad: 'Pamplona', pais: 'España', temp: 9, sens: 7, min: 6, max: 12, desc: 'Lluvia ligera', ic: '🌧️', tipo: 'Agua',
    pk: { id: 249, n: 'Lugia', t: 'Psíquico · Volador', f: 'El guardián de los mares aparece cuando el cielo se encapota.' },
    viento: 18, dir: 'SO', rafaga: 34, prob: 80, mm: 3.2, hum: 88, uv: 1, nivel: 'Bajo',
    c: { a: '#5b8fd9', b: '#17233f', c: '#a9c8ff', d: '#0c1328', t: '#eef4ff' },
    horas: H(9, ['🌧️', '🌧️', '☁️'], [80, 70, 60, 50, 40, 55, 70, 80]),
    dias: [['Hoy', '🌧️', 12, 6, 80], ['Sáb', '☁️', 11, 5, 40], ['Dom', '🌦️', 13, 6, 55], ['Lun', '⛅', 14, 6, 20], ['Mar', '☀️', 15, 5, 5]],
  },
  calor: {
    ciudad: 'Sevilla', pais: 'España', temp: 41, sens: 44, min: 27, max: 43, desc: 'Calor extremo', ic: '☀️', tipo: 'Fuego',
    pk: { id: 219, n: 'Magcargo', t: 'Fuego · Roca', f: 'Su cuerpo arde a 10.000 °C: hoy el asfalto lo envidia.' },
    viento: 9, dir: 'NE', rafaga: 15, prob: 0, mm: 0, hum: 18, uv: 11, nivel: 'Extremo',
    c: { a: '#ff7a2f', b: '#4a1408', c: '#ffc27a', d: '#220802', t: '#fff4ea' },
    horas: H(38, ['☀️', '☀️', '🌤️'], [0, 0, 0, 0, 0, 0, 0, 5]),
    dias: [['Hoy', '☀️', 43, 27, 0], ['Sáb', '☀️', 42, 26, 0], ['Dom', '☀️', 40, 25, 0], ['Lun', '🌤️', 37, 23, 5], ['Mar', '⛅', 33, 21, 10]],
  },
  nieve: {
    ciudad: 'Burgos', pais: 'España', temp: -3, sens: -8, min: -6, max: 1, desc: 'Nieve', ic: '❄️', tipo: 'Hielo',
    pk: { id: 144, n: 'Articuno', t: 'Hielo · Volador', f: 'Las ventiscas siguen a sus alas azules.' },
    viento: 22, dir: 'N', rafaga: 41, prob: 90, mm: 4.5, hum: 82, uv: 1, nivel: 'Bajo',
    c: { a: '#6fd3f0', b: '#10304a', c: '#d4f4ff', d: '#071a2b', t: '#f0fbff' },
    horas: H(-3, ['❄️', '❄️', '🌨️'], [90, 85, 80, 70, 60, 65, 75, 85]),
    dias: [['Hoy', '❄️', 1, -6, 90], ['Sáb', '🌨️', 0, -7, 70], ['Dom', '☁️', 2, -5, 30], ['Lun', '⛅', 4, -3, 10], ['Mar', '☀️', 6, -2, 0]],
  },
  tormenta: {
    ciudad: 'Valencia', pais: 'España', temp: 18, sens: 17, min: 15, max: 21, desc: 'Tormenta eléctrica', ic: '⛈️', tipo: 'Eléctrico',
    pk: { id: 145, n: 'Zapdos', t: 'Eléctrico · Volador', f: 'Dicen que cada trueno es un aleteo suyo.' },
    viento: 35, dir: 'E', rafaga: 62, prob: 95, mm: 11.8, hum: 91, uv: 0, nivel: 'Bajo',
    c: { a: '#ffd23f', b: '#241a45', c: '#ffe98f', d: '#0f0a24', t: '#fffbe8' },
    horas: H(18, ['⛈️', '⛈️', '🌧️'], [95, 90, 85, 90, 80, 70, 60, 50]),
    dias: [['Hoy', '⛈️', 21, 15, 95], ['Sáb', '🌧️', 20, 15, 70], ['Dom', '🌦️', 22, 16, 40], ['Lun', '⛅', 24, 16, 10], ['Mar', '☀️', 25, 17, 0]],
  },
  sol: {
    ciudad: 'Málaga', pais: 'España', temp: 24, sens: 25, min: 16, max: 26, desc: 'Cielo despejado', ic: '☀️', tipo: 'Fuego',
    pk: { id: 38, n: 'Ninetales', t: 'Fuego', f: 'Con sol radiante, sus nueve colas brillan como el oro.' },
    viento: 12, dir: 'SE', rafaga: 20, prob: 0, mm: 0, hum: 45, uv: 6, nivel: 'Alto',
    c: { a: '#ffb43a', b: '#1d5fa8', c: '#ffe9a8', d: '#0d3a73', t: '#fffaf0' },
    horas: H(22, ['☀️', '☀️', '🌤️'], [0, 0, 0, 0, 5, 0, 0, 0]),
    dias: [['Hoy', '☀️', 26, 16, 0], ['Sáb', '☀️', 25, 16, 0], ['Dom', '🌤️', 24, 15, 5], ['Lun', '⛅', 22, 15, 15], ['Mar', '☀️', 24, 14, 0]],
  },
};
const W = new URLSearchParams(location.search).get('w') || 'lluvia';
const D = CLIMAS[W];
const r = document.documentElement.style;
r.setProperty('--a', D.c.a); r.setProperty('--b', D.c.b); r.setProperty('--c', D.c.c); r.setProperty('--d', D.c.d); r.setProperty('--t', D.c.t);
const $ = (s) => document.querySelector(s);
const put = (s, html) => { $(s).innerHTML = html; };
