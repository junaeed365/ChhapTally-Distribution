// Use images exported by the studio so the examples match the downloadable app.
const galleryRoot = new URL('./views/', document.currentScript.src)
const looks = [
  ['jersey', 'Jersey · Navy · M', 'Chest print and personalised back'],
  ['polo', 'Polo · Cream · L', 'Club crest and sleeve badge'],
  ['hood', 'Hoodie · Lilac · S', 'Front graphic and hood badge'],
  ['kurta', 'Panjabi · Teal · L', 'Left chest and back neck'],
  ['tee', 'T-shirt · Black · XL', 'Chest, back and sleeve'],
  ['long', 'Long sleeve · Maroon · M', 'Chevron fabric and team lettering'],
  ['sweat', 'Sweatshirt · Black · M', 'Contrast sleeves and chest print'],
]
function pickPerson(i) {
  const [key, title, caption] = looks[i]
  document.getElementById('garment').textContent = title
  document.getElementById('positions').textContent = caption
  const gallery = document.getElementById('product')
  gallery.replaceChildren()
  for (const side of [0, 1]) {
    const panel = document.createElement('div')
    const image = document.createElementNS('http://www.w3.org/2000/svg', 'svg')
    image.setAttribute('viewBox', side ? '640 0 640 640' : '0 0 640 640')
    image.setAttribute('aria-hidden', 'true')
    const pic = document.createElementNS(image.namespaceURI, 'image')
    pic.setAttribute('width', '1280')
    pic.setAttribute('height', '640')
    pic.setAttribute('href', new URL(key + '.webp', galleryRoot))
    image.append(pic)
    const label = document.createElement('small')
    label.textContent = side ? 'BACK' : 'FRONT'
    panel.append(image, label)
    gallery.append(panel)
  }
  for (const button of document.querySelectorAll('[data-choice]'))
    button.setAttribute('aria-pressed', String(+button.dataset.choice === i))
}
for (const button of document.querySelectorAll('[data-choice]'))
  button.addEventListener('click', () => pickPerson(+button.dataset.choice))
pickPerson(0)
