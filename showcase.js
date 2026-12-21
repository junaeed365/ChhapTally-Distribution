// Reuse the print frames from the editor for the additional garment examples.
const fmt = (v) => +v.toFixed(2)
const esc = (s) =>
  String(s).replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;')
const line = (sku) => ({
  src: 'sample:' + sku,
  w: sku === 'orbit' ? 117 : 75,
  h: sku === 'orbit' ? 53 : 75,
})
const url = (a) => samples[a.src.slice(7)]
const looks = [
  {
    title: 'Jersey · Navy · M',
    areas: 'Front logo   /   Back name & number',
    base: '#23395e',
    light: '#425780',
    deep: '#111d38',
    trim: '#b3eee6',
    logo: 'apex',
  },
  {
    title: 'Polo · Cream · L',
    areas: 'Left chest   /   Left sleeve',
    base: '#f2dfb6',
    light: '#fff7df',
    deep: '#ccad80',
    trim: '#2e473f',
    logo: 'ridge',
  },
  {
    title: 'Hoodie · Lilac · S',
    areas: 'Front graphic   /   Hood badge',
    base: '#bea9ed',
    light: '#ddcbff',
    deep: '#8f73cb',
    trim: '#51358b',
    logo: 'bloom',
  },
  {
    title: 'Panjabi · Teal · L',
    style: 'Panjabi',
    color: 'Teal',
    areas: 'Left chest   /   Nape',
    prints: [
      { position: 'Left chest', sku: 'ridge' },
      { position: 'Nape', sku: 'orbit' },
    ],
  },
  {
    title: 'Joggers · Black · XL',
    style: 'Joggers',
    color: 'Black',
    areas: 'Right leg   /   Left back leg',
    prints: [
      { position: 'Right leg', sku: 'bloom' },
      { position: 'Left back leg', sku: 'ridge' },
    ],
  },
  {
    title: 'Dress · Maroon · M',
    style: 'Dress',
    color: 'Maroon',
    areas: 'Front   /   Back',
    prints: [
      { position: 'Front', sku: 'bloom' },
      { position: 'Back', sku: 'orbit' },
    ],
  },
]
function garmentArt(index, back) {
  if (looks[index].prints) return sketch(looks[index], back)
  const { title, base, light, deep, trim, logo } = looks[index]
  const jersey = index === 0,
    polo = index === 1,
    hoodie = index === 2
  const id = back ? 'B' : 'F'
  const arms = hoodie
    ? 'M80 24 29 47 1 191 31 199 55 103 49 234Q120 241 191 234L185 103 209 199 239 191 211 47 160 24'
    : 'M83 17 27 39 1 102 42 119 53 96 49 232Q120 239 191 232L187 96 198 119 239 102 213 39 157 17'
  const top = arms + (back ? 'Q120 9 83 17Z' : 'Q120 45 83 17Z')
  const art = (name, x, y, w, h) =>
    '<image href="' +
    samples[name] +
    '" x="' +
    x +
    '" y="' +
    y +
    '" width="' +
    w +
    '" height="' +
    h +
    '"/>'
  const rib = hoodie
    ? 'M1 180L34 189L31 199L1 191ZM239 180L206 189L209 199L239 191ZM50 218Q120 226 190 218L191 234Q120 241 49 234Z'
    : 'M4 95L45 112L42 119L1 102ZM236 95L195 112L198 119L239 102Z'
  const panels =
    '<path d="M27 39Q57 63 53 96L64 111L56 221L49 232L53 96Q54 60 27 39M213 39Q183 63 187 96L176 111L184 221L191 232L187 96Q186 60 213 39" fill="' +
    deep +
    '" opacity=".65"/>' +
    '<path d="M54 224 Q120 231 186 224 M30 42Q58 65 53 98M210 42Q182 65 187 98" fill="none" stroke="' +
    deep +
    '" opacity=".72" stroke-width="1.2" stroke-dasharray="2 1"/>' +
    '<path d="' +
    rib +
    '" fill="' +
    trim +
    '" opacity=".88"/>'
  const stripes = jersey
    ? '<g clip-path="url(#shape' +
      id +
      ')"><path d="M-2 67L52 47 86 16M242 67L188 47 154 16" stroke="' +
      trim +
      '" stroke-width="4" fill="none"/>' +
      '<path d="M-2 75L56 53 91 19M242 75L184 53 149 19" stroke="' +
      trim +
      '" stroke-width="1.5" fill="none"/>' +
      '<path d="M40 216L218 154L209 164L42 225ZM35 233L233 164L226 176L43 241Z" opacity=".32" fill="' +
      light +
      '"/></g>'
    : ''
  let neckline =
    '<path d="M83 17Q120 ' +
    (back ? '34' : '74') +
    ' 157 17L150 15Q120 ' +
    (back ? '30' : '56') +
    ' 90 15Z" fill="' +
    trim +
    '"/>'
  if (polo && !back)
    neckline =
      '<path d="M84 16L120 34L156 16L150 46L120 34L90 46Z" fill="#2e473f"/><path d="M120 34V75" stroke="#a5916e" stroke-width="4"/><circle cx="120" cy="48" r="2.3" fill="#fff"/><circle cx="120" cy="61" r="2.3" fill="#fff"/>'
  if (hoodie)
    neckline = back
      ? '<path d="M74 24C60 -2 180 -2 166 24L161 45Q120 101 79 45Z" fill="url(#cloth' +
        id +
        ')" stroke="' +
        deep +
        '"/>' +
        art('ridge', 106, 24, 28, 28)
      : '<path d="M74 26C60 -4 180 -4 166 26L120 52Z" fill="' +
        deep +
        '"/><path d="M74 22Q120 57 166 22L120 52Z" fill="' +
        light +
        '"/><path d="M103 37L102 79M137 37L138 75" stroke="white" stroke-width="2.6" stroke-linecap="round"/><path d="M79 161H161L173 183V211H67V183Z" fill="' +
        light +
        '" opacity=".55" stroke="' +
        deep +
        '"/>'
  const graphic =
    jersey && back
      ? '<g text-anchor="middle" font-family="Inter, sans-serif" fill="#ecfff9"><text x="120" y="75" font-size="19" font-weight="710" letter-spacing="2.3">NADIA</text><text x="118" y="157" font-size="84" font-weight="820" letter-spacing="-4">07</text></g>'
      : back
        ? ''
        : polo
          ? art(logo, 140, 65, 30, 30) +
            '<g transform="rotate(-19,213,83)">' +
            art('bolt', 198, 73, 28, 20) +
            '</g>'
          : jersey
            ? art(logo, 67, 81, 106, 49)
            : art(logo, 87, 83, 66, 66)
  return (
    '<svg viewBox="0 0 240 248" role="img" aria-label="' +
    title +
    ' ' +
    (back ? 'back' : 'front') +
    '"><defs><linearGradient id="cloth' +
    id +
    '"><stop stop-color="' +
    base +
    '"/><stop offset=".22" stop-color="' +
    deep +
    '"/><stop offset=".33" stop-color="' +
    base +
    '"/><stop offset=".65" stop-color="' +
    light +
    '"/><stop offset=".8" stop-color="' +
    base +
    '"/><stop offset="1" stop-color="' +
    deep +
    '"/></linearGradient><clipPath id="shape' +
    id +
    '"><path d="' +
    top +
    '"/></clipPath></defs><path d="' +
    top +
    '" fill="url(#cloth' +
    id +
    ')" stroke="' +
    deep +
    '" stroke-width="1.25"/>' +
    panels +
    stripes +
    neckline +
    graphic +
    '</svg>'
  )
}
function pickPerson(k) {
  const example = looks[k]
  document.getElementById('garment').textContent = example.title
  document.getElementById('positions').textContent = example.areas
  document.getElementById('product').innerHTML = [false, true]
    .map(
      (back) =>
        '<div>' + garmentArt(k, back) + '<small>' + (back ? 'BACK' : 'FRONT') + '</small></div>',
    )
    .join('')
  for (const button of document.querySelectorAll('[data-choice]'))
    button.setAttribute('aria-pressed', String(+button.dataset.choice === k))
}
for (const button of document.querySelectorAll('[data-choice]'))
  button.addEventListener('click', () => pickPerson(+button.dataset.choice))
pickPerson(0)
