function clothColour(r, fallback = '#adb5c8') {
  const colors = {
    navy: '#25385c',
    cream: '#f6e6c4',
    lilac: '#c9b4f8',
    teal: '#147a78',
    black: '#252736',
    ivory: '#fff7e6',
    white: '#fff',
    green: '#4b855c',
    red: '#b73144',
    blue: '#546ed1',
    pink: '#ffadcb',
    maroon: '#913b51',
    orange: '#fa8136',
    yellow: '#ffce50',
    grey: '#9698a3',
    gray: '#9698a3',
    'navy blue': '#25385c',
    'royal blue': '#2346ac',
    'sky blue': '#73c4ed',
    sky: '#73c4ed',
    olive: '#666d39',
    'bottle green': '#175242',
    ash: '#aeafb3',
    charcoal: '#454650',
    lavender: '#c6b8f2',
    purple: '#743fb1',
    gold: '#d29b32',
    burgundy: '#712737',
    mint: '#9fe9c6',
    beige: '#deceb1',
    brown: '#764c36',
    'off white': '#fcf8eb',
    'off-white': '#fcf8eb',
    কালো: '#252736',
    সাদা: '#ffffff',
    নীল: '#546ed1',
    নেভি: '#25385c',
    'নেভি ব্লু': '#25385c',
    আকাশি: '#73c4ed',
    হলুদ: '#ffce50',
    লাল: '#b73144',
    মেরুন: '#913b51',
    সবুজ: '#4b855c',
    গোলাপি: '#ffadcb',
    কমলা: '#fa8136',
    ধূসর: '#9698a3',
  }
  const fabric =
    (Object.hasOwn(colors, r.color.toLowerCase()) ? colors[r.color.toLowerCase()] : null) ||
    (/^#[a-fA-F0-9]{6}$/.test(r.color) ? r.color : fallback)
  return fabric
}

// Dimensions are examples of a flat, usable print area. Each blank can override them.
// The SVG frame stays separate from the measured millimetres sent to production.
const garmentTypes = [
  ['T-shirt', 'tee', /t[\s-]?shirt|tee|টি.?শার্ট/i],
  ['Jersey', 'jersey', /jersey|জার্সি|football|cricket/i],
  ['Polo', 'polo', /polo|পোলো/i],
  ['Long sleeve', 'long', /long.?sleeve|full.?sleeve|ফুল হাতা/i],
  ['Formal shirt', 'shirt', /shirt|শার্ট/i],
  ['Tank top', 'vest', /vest|sleeveless|tank|গেঞ্জি/i],
  ['Hoodie', 'hood', /hood|হুডি/i],
  ['Sweatshirt', 'sweat', /sweat|sweater|jumper/i],
  ['Jacket', 'jacket', /jacket|blazer|windbreaker|coat|জ্যাকেট/i],
  ['Panjabi', 'kurta', /panj?abi|punjabi|kurta|পাঞ্জাবি/i],
  ['Kameez', 'tunic', /kameez|kurti|kamiz|কামিজ/i],
  ['Dress', 'dress', /dress|frock|গাউন|ফ্রক/i],
  ['Abaya', 'abaya', /abaya|burqa|borka|আবায়া/i],
  ['Sari', 'sari', /saree|sari|শাড়ি|শাড়ি/i],
  ['Trousers', 'pants', /trouser|pant|জগার|প্যান্ট/i],
  ['Jeans', 'jeans', /jean|denim/i],
  ['Joggers', 'jog', /jogger|track.?pant/i],
  ['Leggings', 'tight', /legging|tight/i],
  ['Shorts', 'shorts', /shorts|হাফপ্যান্ট/i],
  ['Skirt', 'skirt', /skirt|lehenga/i],
  ['Lungi', 'lungi', /lungi|লুঙ্গি/i],
  ['Salwar', 'salwar', /salwar|shalwar|সালোয়ার/i],
  ['Baby bodysuit', 'baby', /baby|bodysuit|onesie|romper/i],
  ['Apron', 'apron', /apron|এপ্রোন/i],
  ['Cap', 'cap', /cap|ক্যাপ/i],
  ['Bucket hat', 'hat', /hat/i],
  ['Scarf / hijab', 'scarf', /hijab|scarf|dupatta|orna|ওড়না|হিজাব/i],
  ['Sock', 'sock', /sock|মোজা/i],
  ['Tote bag', 'bag', /bag|tote|ব্যাগ/i],
  ['Custom panel', 'flat', /.*/],
]
const styleKind = (s) => {
  const key = s.trim().toLowerCase()
  const exact = garmentTypes.find(([label]) => key === label.toLowerCase())
  if (exact) return exact[1]
  for (const k of [
    'jog',
    'shorts',
    'sweat',
    'vest',
    'long',
    'polo',
    'jersey',
    'hood',
    'jacket',
    'tee',
  ]) {
    if (garmentTypes.find((g) => g[1] === k)[2].test(key)) return k
  }
  return garmentTypes.find((g) => g[2].test(key))[1]
}
const longArms = ['long', 'shirt', 'hood', 'sweat', 'jacket', 'kurta', 'tunic', 'abaya']
const shortArms = ['tee', 'jersey', 'polo', 'baby', 'dress']
const divided = ['pants', 'jeans', 'jog', 'tight', 'shorts', 'salwar']
const arms = ['Left sleeve', 'Right sleeve'],
  legs = ['Left leg', 'Right leg'],
  cuffs = ['Left cuff', 'Right cuff']
const faces = [
  'Front',
  'Back',
  ...arms,
  ...cuffs,
  ...legs,
  'Hood',
  'Left back leg',
  'Right back leg',
  'Custom',
]
function faceOf(p) {
  if (p.pose) return p.pose.face
  const s = p.position.toLowerCase()
  const left = /left|বাম|^l[ .-]/.test(s)
  if (/cuff/.test(s)) return cuffs[left ? 0 : 1]
  if (/\barm\b|sleeve|হাতা/.test(s)) return arms[left ? 0 : 1]
  if (/\bleg\b|thigh|calf|knee/.test(s))
    return /back|calf/.test(s) ? faces[left ? 9 : 10] : legs[left ? 0 : 1]
  if (/hood/.test(s)) return 'Hood'
  if (/back|nape|rear|পিছ/.test(s)) return 'Back'
  return /^custom/i.test(s) ? 'Custom' : 'Front'
}
function garmentFaces(r) {
  const k = styleKind(r.style)
  return [
    ...new Set([
      ...(divided.includes(k) ? [...legs, faces[9], faces[10]] : []),
      'Front',
      'Back',
      ...(longArms.includes(k) || shortArms.includes(k) || k === 'flat' ? arms : []),
      ...(longArms.includes(k) ? cuffs : []),
      ...(k === 'hood' ? ['Hood'] : []),
      ...r.prints.map(faceOf),
      ...Object.keys(r.panels || {}),
      'Custom',
    ]),
  ]
}
function panelOf(r, face) {
  const k = styleKind(r.style)
  const sample = arms.includes(face)
    ? longArms.includes(k)
      ? [135, 410]
      : [140, 115]
    : cuffs.includes(face)
      ? [100, 45]
      : /leg/.test(face)
        ? k === 'shorts'
          ? [140, 155]
          : [135, 440]
        : face === 'Hood'
          ? [155, 105]
          : face === 'Custom'
            ? [300, 300]
            : divided.includes(k)
              ? [335, 135]
              : {
                  baby: [170, 175],
                  cap: [115, 58],
                  hat: [120, 60],
                  sock: [65, 95],
                  sari: [350, 560],
                  scarf: [220, 510],
                  bag: [270, 280],
                  skirt: [300, 275],
                  lungi: [360, 420],
                  apron: [235, 320],
                  flat: [300, 300],
                  dress: [225, 230],
                  abaya: [280, 520],
                  kurta: [270, 480],
                  tunic: [255, 430],
                  hood: [320, face === 'Front' ? 250 : 410],
                }[k] || [320, 420]
  return r.panels?.[face] || { w: sample[0], h: sample[1] }
}
const spinStyle = (r) => [...longArms, 'jersey', 'tee', 'polo'].includes(styleKind(r.style))
const motifs = ['Solid', 'Fade', 'Pinstripe', 'Hoops', 'Sash', 'Chevron', 'Side panels', 'Diamond']
function finishNote(r) {
  const f = r.finish
  if (!f) return ''
  return (
    'Sleeves ' +
    f.sleeve +
    ' · Trims ' +
    f.rib +
    (styleKind(r.style) === 'hood' ? ' · Hood lining ' + f.lining : '') +
    (f.pattern
      ? ' · Body ' +
        f.pattern.style +
        ' ' +
        f.pattern.ink +
        ' at ' +
        f.pattern.strength +
        '% · scale ' +
        f.pattern.scale +
        '%' +
        (f.pattern.reverse ? ' · reversed' : '')
      : '')
  )
}
function validateGeometry(r) {
  if (r.finish !== undefined)
    need(
      !!r.finish &&
        typeof r.finish === 'object' &&
        !Array.isArray(r.finish) &&
        Object.keys(r.finish).length === (r.finish.pattern === undefined ? 3 : 4) &&
        ['sleeve', 'rib', 'lining'].every(
          (k) => typeof r.finish[k] === 'string' && /^#[0-9a-f]{6}$/i.test(r.finish[k]),
        ),
      'Check the three garment colours.',
    )
  const pattern = r.finish?.pattern
  if (pattern !== undefined)
    need(
      !!pattern &&
        hasPlate(r) &&
        motifs.slice(1).includes(pattern.style) &&
        typeof pattern.ink === 'string' &&
        /^#[0-9a-f]{6}$/i.test(pattern.ink) &&
        Number.isInteger(pattern.strength) &&
        pattern.strength >= 5 &&
        pattern.strength <= 100 &&
        Number.isInteger(pattern.scale) &&
        pattern.scale >= 50 &&
        pattern.scale <= 180 &&
        typeof pattern.reverse === 'boolean',
      'Review body pattern, colour and slider limits.',
    )
  const mm = (v, min = 0) => Number.isFinite(v) && v >= min && v <= 3000 && v === fmt(v)
  if (r.panels !== undefined) {
    need(
      r.panels && typeof r.panels === 'object' && !Array.isArray(r.panels),
      'Invalid print panels.',
    )
    for (const [key, q] of Object.entries(r.panels))
      need(
        faces.includes(key) &&
          q &&
          mm(q.w, 10) &&
          mm(q.h, 10) &&
          (q.ref === undefined ||
            (typeof q.ref === 'string' && q.ref.length <= 48 && !/[\x00-\x1f]/.test(q.ref))),
        'Use a panel width and height of 10–3000 mm.',
      )
  }
  for (const { pose } of r.prints)
    if (pose !== undefined)
      need(
        pose && faces.includes(pose.face) && mm(pose.x) && mm(pose.y),
        'Check the position on the garment.',
      )
}
const limitMm = (v, cap) => fmt(Math.max(0, Math.min(v, cap)))
function positionOn(p, a, q) {
  const left = /left|বাম/i.test(p.position)
  const chest = /chest|pocket/i.test(p.position)
  const dx = chest ? (left ? 0.78 : 0.22) : 0.5
  const dy = /hem/i.test(p.position)
    ? 0.98
    : /nape|name/i.test(p.position)
      ? 0.04
      : chest
        ? 0.18
        : /number/i.test(p.position)
          ? 0.65
          : 0.4
  return {
    x: p.pose?.x ?? limitMm(q.w * dx - a.w / 2, q.w - a.w),
    y: p.pose?.y ?? limitMm((q.h - a.h) * dy, q.h - a.h),
    w: a.w,
    h: a.h,
  }
}
const outOfBounds = (o, q) => o.x + o.w > q.w + 0.001 || o.y + o.h > q.h + 0.001
function placementProblem(r, order = job.order, only = '') {
  const others = []
  for (const p of r.prints) {
    const f = faceOf(p)
    if (only && f !== only) continue
    const q = panelOf(r, f),
      a = order.find((a) => a.sku === p.sku)
    if (!a) continue
    const box = positionOn(p, a, q)
    if (!p.pose && !r.panels?.[f] && !r.prints.some((v) => v.pose?.face === f)) continue
    if (outOfBounds(box, q))
      return p.position + ' exceeds the ' + f + ' panel. Resize or adjust the panel.'
    const collision = others.find(
      ({ o, face }) =>
        f === face &&
        o.x < box.x + box.w - 0.001 &&
        o.y < box.y + box.h - 0.001 &&
        box.x < o.x + o.w - 0.001 &&
        box.y < o.y + o.h - 0.001,
    )
    if (collision) return p.position + ' overlaps ' + collision.name + '. Move the prints apart.'
    others.push({ o: box, name: p.position, face: f })
  }
  return ''
}
function checkPlacements(t) {
  for (const r of t.rows) {
    const err = placementProblem(r)
    if (err) return tag(r) + ' · ' + err
  }
  return ''
}
function placementText(r, p) {
  const face = faceOf(p),
    q = panelOf(r, face)
  if (!p.pose && !r.panels?.[face]) return ''
  const pos = positionOn(p, line(p.sku), q)
  return (
    face +
    ' · ' +
    (r.panels?.[face] ? '' : 'guide ') +
    q.w +
    '×' +
    q.h +
    ' mm · left ' +
    pos.x +
    ' · top ' +
    pos.y +
    ' mm' +
    (q.ref ? ' · ' + q.ref : '')
  )
}
function fitFrame(box, q) {
  const [x, y, w, h] = box,
    s = Math.min(w / q.w, h / q.h)
  return { x: x + (w - q.w * s) / 2, y: y + (h - q.h * s) / 2, w: q.w * s, h: q.h * s, s }
}
// On the front, the wearer's left is the operator's right.
function printFrame(r, f) {
  const k = styleKind(r.style),
    q = panelOf(r, f),
    back = /back/i.test(f),
    left = f.startsWith('Left')
  const extended = longArms.includes(k),
    longBody = ['kurta', 'tunic', 'abaya'].includes(k)
  const right = left !== back
  let box
  if (arms.includes(f)) box = extended ? [left ? 81 : 6, 27, 13, 39] : [left ? 80 : 6, 23, 14, 14]
  else if (cuffs.includes(f)) box = [left ? 84 : 4, 69, 12, 5]
  else if (f === 'Hood') box = [39, 6, 22, 12]
  else if (/leg/.test(f)) box = [right ? 53 : 30, 34, 17, k === 'shorts' ? 25 : 52]
  else if (divided.includes(k)) box = [32, 14, 36, 16]
  else
    box =
      {
        bag: [23, 33, 54, 52],
        apron: [32, 29, 36, 47],
        cap: [24, 35, 52, 21],
        hat: [25, 33, 50, 22],
        sock: [43, 14, 22, 35],
        scarf: [33, 10, 34, 76],
        sari: [20, 9, 60, 79],
        lungi: [24, 15, 52, 69],
        skirt: [29, 26, 42, 50],
        flat: [11, 11, 78, 78],
        baby: [30, 26, 40, 39],
        dress: [35, 19, 30, 27],
        hood: [31, 25, 38, back ? 56 : 30],
        vest: [33, 29, 34, 53],
      }[k] || (longBody ? [34, 25, 32, 56] : [29, 24, 42, 59])
  return fitFrame(box, q)
}

let clothSerial = 0
function garmentSvg(r, back = false, panel = '', layers = '', inline = false) {
  const fabric = !r.finish
      ? clothColour(r)
      : arms.includes(panel)
        ? r.finish.sleeve
        : cuffs.includes(panel)
          ? r.finish.rib
          : clothColour(r),
    k = styleKind(r.style),
    uid = 'knit' + ++clothSerial
  const long = longArms.includes(k),
    deep = ['kurta', 'tunic', 'abaya'].includes(k)
  const trim = (d, width = 0.62, color = '#fff', opacity = 0.45) =>
    '<path d="' +
    d +
    '" stroke="' +
    color +
    '" stroke-opacity="' +
    opacity +
    '" stroke-width="' +
    width +
    '" fill="none" />'
  const piece = (d, colour = fabric, alpha = 1) =>
    '<path d="' + d + '" fill="' + colour + '" opacity="' + alpha + '"/>'
  const edge = (d) => trim(d, 0.7, '#10132e', 0.32)
  let outline,
    detail = '',
    behind = '',
    fold = true
  if (panel) {
    const q = panelOf(r, panel),
      frame = fitFrame([14, 14, 72, 72], q)
    const l = frame.x - 4,
      t = frame.y - 4,
      b = frame.y + frame.h + 4,
      e = 100 - l
    if (arms.includes(panel)) {
      outline =
        'M' +
        (l - 6) +
        ' ' +
        t +
        'Q50 ' +
        (t - 16) +
        ' ' +
        (e + 6) +
        ' ' +
        t +
        ' L' +
        e +
        ' ' +
        b +
        'H' +
        l +
        'Z'
      detail =
        trim('M' + l + ' ' + (b - 4) + 'H' + e + 'M' + l + ' ' + (b - 3) + 'H' + e) +
        edge('M' + l + ' ' + t + 'Q50 ' + (t - 12) + ' ' + e + ' ' + t)
    } else if (panel === 'Hood') {
      outline = 'M' + l + ' ' + b + 'V' + t + 'Q50 ' + (t - 18) + ' ' + e + ' ' + t + 'V' + b + 'Z'
      detail = edge('M50 ' + (t - 9) + 'V' + b)
    } else {
      outline = 'M' + l + ' ' + t + 'H' + e + 'V' + b + 'H' + l + 'Z'
      detail = trim(
        'M' + (l + 2) + ' ' + (t + 2) + 'H' + (e - 2) + 'V' + (b - 2) + 'H' + (l + 2) + 'Z',
      )
    }
  } else if (divided.includes(k)) {
    const short = k === 'shorts',
      tight = k === 'tight',
      jog = k === 'jog',
      wide = k === 'salwar',
      bottom = short ? 65 : 94
    const l = short ? 16 : tight ? 32 : jog ? 27 : wide ? 17 : 23,
      e = 100 - l,
      inside = short ? 46 : 43
    outline =
      'M26 6H74Q78 16 78 27L' +
      e +
      ' ' +
      bottom +
      'H' +
      (100 - inside) +
      'L50 38L' +
      inside +
      ' ' +
      bottom +
      'H' +
      l +
      'L22 27Q22 16 26 6Z'
    detail =
      trim(
        'M25 12H75M' +
          l +
          ' ' +
          (bottom - 3) +
          'H' +
          inside +
          'M' +
          (100 - inside) +
          ' ' +
          (bottom - 3) +
          'H' +
          e,
      ) + edge('M25 11H75M50 11V36')
    if (!back)
      detail +=
        edge('M24 25Q32 23 34 12M76 25Q68 23 66 12') +
        (jog || short || wide ? trim('M48 10L44 22M52 10L55 20', 1.3) : trim('M53 12V26L50 29'))
    else detail += trim('M29 16H43V26L36 29L29 26ZM57 16H71V26L64 29L57 26Z')
    if (k === 'jeans') detail += trim('M29 7V12M71 7V12M47 7V12M54 7V12', 1.7, '#fed28b')
    if (jog) detail += piece('M27 88H43V94H27ZM57 88H73V94H57Z', '#11162e', 0.3)
  } else if (k === 'cap' || k === 'hat') {
    fold = false
    outline =
      k === 'cap'
        ? 'M14 57Q13 20 50 20Q87 20 86 57Q50 48 14 57Z'
        : 'M21 56L27 24Q50 19 73 24L79 56L95 73Q50 83 5 73Z'
    detail = edge('M20 56Q50 49 80 56M50 21Q25 25 24 54M50 21Q75 25 76 54')
    if (k === 'cap')
      detail +=
        (back
          ? piece('M37 54Q50 31 63 54Z', '#eeeefa')
          : piece('M14 57Q50 48 86 57L95 72Q92 76 80 73Q50 63 20 73Q8 76 5 72Z') +
            trim('M9 70Q50 56 91 70')) +
        '<circle cx="50" cy="20" r="2" fill="' +
        fabric +
        '"/>'
    else detail += trim('M8 71Q50 79 92 71M11 68Q50 76 89 68')
  } else if (['flat', 'sari', 'scarf', 'skirt', 'lungi'].includes(k)) {
    const l = k === 'scarf' ? 29 : k === 'sari' ? 17 : k === 'lungi' ? 20 : k === 'skirt' ? 30 : 7
    outline =
      k === 'skirt'
        ? 'M30 12H70Q74 48 91 83Q50 96 9 83Q26 48 30 12Z'
        : 'M' + l + ' 6H' + (100 - l) + 'V92H' + l + 'Z'
    detail =
      k === 'skirt'
        ? trim('M29 20H71M12 80Q50 92 88 80') + edge('M40 21L33 85M60 21L67 85')
        : trim('M' + l + ' 11H' + (100 - l) + 'M' + l + ' 88H' + (100 - l)) +
          (k === 'sari'
            ? trim('M22 6V92M78 6V92M17 77H83', 2.5, '#ffd482') + trim('M17 80H83', 0.85, '#ffdf99')
            : '')
    if (k === 'scarf')
      for (let x = 30; x < 71; x += 3) detail += trim('M' + x + ' 92v4', 1.6, fabric, 0.9)
  } else if (k === 'sock') {
    outline = 'M38 6H70L68 63Q76 75 66 82L29 95C14 98 10 85 20 78L39 63Z'
    detail = trim('M38 13H70M38 16H70M20 78Q30 81 29 94M68 62Q53 67 66 82', 1.5)
  } else if (k === 'bag' || k === 'apron') {
    const bag = k === 'bag'
    behind = trim(
      bag
        ? 'M34 32V20C34 -1 66 -1 66 20V32'
        : 'M37 27V17C37 -1 63 -1 63 17V27M27 44Q8 45 9 75M73 44Q92 45 91 75',
      4,
      fabric,
      1,
    )
    outline = bag ? 'M17 26H83L85 93H15Z' : 'M32 22H68Q68 43 82 43L84 94H16L18 43Q32 43 32 22Z'
    detail =
      trim(bag ? 'M17 31H83M16 89H84' : 'M32 25H68M17 91H83') +
      (!bag && !back ? edge('M32 61H68V79H32Z') : '')
  } else {
    const regular =
      'M38 9Q50 14 62 9L85 18L98 40L80 49L74 38L76 92Q50 95 24 92L26 38L20 49L2 40L15 18Z'
    outline = long
      ? 'M38 9Q50 13 62 9L84 17L98 74L84 78L75 41L76 92H24L25 41L16 78L2 74L16 17Z'
      : regular
    if (deep)
      outline =
        'M40 6Q50 11 60 6L79 14L97 73L84 76L70 34L' +
        (k === 'abaya' ? '82 94Q50 99 18 94' : '73 94H27') +
        'L30 34L16 76L3 73L21 14Z'
    if (k === 'vest') outline = 'M32 8L40 6Q50 32 60 6L68 8Q64 33 77 37L78 93H22L23 37Q36 33 32 8Z'
    if (k === 'baby')
      outline =
        'M38 9Q50 14 62 9L85 18L98 40L80 49L74 38L75 70Q61 72 60 89H40Q39 72 25 70L26 38L20 49L2 40L15 18Z'
    if (k === 'dress')
      outline =
        'M39 6Q50 18 61 6L82 15L96 36L80 43L70 32L68 45L89 88Q50 98 11 88L32 45L30 32L20 43L4 36L18 15Z'
    if (r.finish && spinStyle(r)) {
      const s = deep
        ? 'M40 5L30 34L25 80H0V5ZM60 5L70 34L75 80H100V5Z'
        : long
          ? 'M16 17Q25 23 25 41L20 80H0V5ZM84 17Q75 23 75 41L80 80H100V5Z'
          : k === 'jersey'
            ? 'M38 9L26 38L21 50H0V3ZM62 9L74 38L79 50H100V3Z'
            : 'M15 18Q25 24 26 38L21 50H0V3ZM85 18Q75 24 74 38L79 50H100V3Z'
      const rib = deep
        ? 'M0 66L19 70V80H0ZM100 66L81 70V80H100ZM15 90H85V99H15Z'
        : long
          ? 'M0 68L20 72V80H0ZM100 68L80 72V80H100ZM22 87H78V99H22Z'
          : 'M0 34L22 44V50H0ZM100 34L78 44V50H100ZM22 90H78V99H22Z'
      detail += piece(s, r.finish.sleeve) + piece(rib, r.finish.rib)
    }
    if (k !== 'vest') {
      detail += edge(
        deep ? 'M21 14Q27 25 30 34M79 14Q73 25 70 34' : 'M15 18Q25 24 26 38M85 18Q75 24 74 38',
      )
      detail += trim(long ? 'M4 69L17 73M83 73L96 69' : 'M5 36L21 44M79 44L95 36', 1)
    }
    if (k === 'baby') detail += trim('M42 85H58M45 85v2M55 85v2', 1.6)
    else if (k === 'dress') detail += trim('M32 44H68M13 85Q50 95 87 85', 1.4)
    else if (deep) detail += trim('M28 90H72M30 79V93M70 79V93')
    else detail += trim('M25 88Q50 90 75 88')
    if (k === 'tunic') detail += trim('M40 8L50 22L60 8M29 84H71M30 81H70', 1.6, '#ffeecc', 0.7)
    if (k === 'sweat')
      detail += piece(
        'M24 85H76V92H24ZM2 74L4 68L18 73L16 78ZM84 78L82 73L96 68L98 74Z',
        '#15162a',
        0.26,
      )
    if (k === 'jersey') {
      detail +=
        piece('M38 9L15 18L2 40L20 49L26 38ZM62 9L85 18L98 40L80 49L74 38Z', '#fafcff', 0.14) +
        trim('M38 10L26 38M62 10L74 38M5 36L21 44M79 44L95 36', 1.6) +
        trim('M7 33L22 41M78 41L93 33')
    }
    if (k === 'hood') {
      detail +=
        piece('M31 16Q27 1 50 2Q73 1 69 16L50 25Z') + edge('M31 16Q27 1 50 2Q73 1 69 16L50 25Z')
      if (!back)
        detail +=
          piece('M34 14Q50 0 66 14L50 24Z', r.finish?.lining || '#11142b', r.finish ? 1 : 0.5) +
          trim('M42 21L40 36M58 21L60 36', 1) +
          edge('M36 62H64L71 76V83H29V76Z')
    } else if (!back && ['polo', 'shirt', 'jacket', 'kurta'].includes(k)) {
      if (k === 'shirt' || k === 'jacket')
        detail += edge('M50 17V92') + trim('M51 17V92', k === 'shirt' ? 0.6 : 1.8)
      detail +=
        piece('M37 8L50 15L63 8L62 22L50 16L38 22Z', '#f6fdff', 0.58) +
        edge('M37 8L50 15L63 8L62 22L50 16L38 22Z')
      if (k !== 'jacket')
        for (let y = 21; y < (k === 'shirt' ? 88 : 36); y += 9)
          detail += '<circle r=".9" cx="50" cy="' + y + '" fill="white"/>'
    } else if (k !== 'vest' && k !== 'dress') {
      const seam = back
        ? 'M38 10Q50 15 62 10'
        : k === 'jersey'
          ? 'M38 10L50 20L62 10'
          : 'M38 10Q50 28 62 10'
      detail += piece(seam + 'Z', '#12132f', 0.44) + trim(seam, 2.4, '#fffffa', 0.56)
    }
  }
  // Gallery tiles are small. Keep them free of offscreen clipping and gradient layers.
  if (r.thumbnail)
    return (
      '<svg viewBox="0 0 100 100" class="shirt" aria-hidden="true">' +
      behind +
      piece(outline) +
      detail +
      edge(outline) +
      '</svg>'
    )
  const shadow =
    '<linearGradient id="' +
    uid +
    '"><stop stop-color="#10162a" stop-opacity=".27"/><stop offset=".19" stop-color="#fff" stop-opacity=".13"/><stop offset=".35" stop-color="#090f28" stop-opacity=".06"/><stop offset=".58" stop-color="white" stop-opacity=".06"/><stop offset=".81" stop-color="#0b1129" stop-opacity=".12"/><stop offset="1" stop-color="#0e122c" stop-opacity=".24"/></linearGradient>'
  if (fold) detail += piece('M28 34L35 47L30 42L28 80ZM72 34L65 47L70 42L72 80Z', '#10182d', 0.1)
  return (
    '<svg ' +
    (inline ? 'xmlns="http://www.w3.org/2000/svg" width="400" height="400" ' : '') +
    'viewBox="0 0 100 100" class="shirt" role="img" aria-label="' +
    esc(r.style) +
    ' · ' +
    (panel || (back ? 'Back' : 'Front')) +
    '"><defs>' +
    shadow +
    '<clipPath id="clip' +
    uid +
    '"><path d="' +
    outline +
    '"/></clipPath></defs>' +
    behind +
    piece(outline) +
    '<g clip-path="url(#clip' +
    uid +
    ')">' +
    piece(outline, 'url(#' + uid + ')') +
    detail +
    '</g>' +
    edge(outline) +
    layers +
    '</svg>'
  )
}
function sketch(r, back = false, inline = false) {
  const layers = r.prints
    .map((p) => {
      const f = faceOf(p)
      if ((/back/i.test(f) || f === 'Hood') !== back || f === 'Custom') return ''
      const a = line(p.sku)
      if (!a?.src) return ''
      const q = panelOf(r, f),
        frame = printFrame(r, f),
        o = positionOn(p, a, q)
      const s = Math.min(frame.s, frame.w / a.w, frame.h / a.h)
      return (
        '<image x="' +
        (frame.x + limitMm(o.x * frame.s, frame.w - s * a.w)) +
        '" y="' +
        (frame.y + limitMm(o.y * frame.s, frame.h - s * a.h)) +
        '" width="' +
        s * a.w +
        '" height="' +
        s * a.h +
        '" href="' +
        esc(inline && a.src.startsWith('data:') ? a.src : url(a)) +
        '"/>'
      )
    })
    .join('')
  return garmentSvg(r, back, '', layers, inline)
}
