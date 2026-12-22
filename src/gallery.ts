type GalleryPhoto = {
  src: string
  alt: string
  width?: number
  height?: number
}

export function showGallery(photos: GalleryPhoto[]) {
  if (!photos.length) return

  const gallery = document.querySelector<HTMLElement>('#galeri')!
  const list = gallery.querySelector('ul')!
  const note = gallery.querySelector<HTMLElement>('.gallery__note')!
  const controls = gallery.querySelector<HTMLElement>('.gallery__controls')!
  const [previous, next] = controls.querySelectorAll('button')
  const counter = controls.querySelector('span')!
  let illustrations = 0

  const slides = photos.map(({ src, alt, width, height }, index) => {
    const slide = document.createElement('li')
    const showIllustration = () => {
      slide.replaceChildren()
      slide.classList.add('illustration')
      slide.setAttribute('aria-label', `Ilustrasi pengganti foto ${index + 1}`)
      illustrations++
      note.textContent = illustrations === photos.length
        ? 'Foto kami akan menyusul.'
        : 'Sebagian foto masih diwakili ilustrasi.'
      note.hidden = false
    }

    if (src.trim()) {
      const image = new Image()
      image.alt = alt.trim() || `Foto pasangan ${index + 1}`
      // Sisakan ruang sesuai proporsi foto sebelum gambar selesai dimuat.
      if (width && height) {
        image.width = width
        image.height = height
      }
      image.loading = 'lazy'
      image.addEventListener('error', showIllustration, { once: true })
      image.src = src.trim()
      slide.append(image)
    } else {
      showIllustration()
    }
    list.append(slide)
    return slide
  })

  gallery.hidden = false
  if (slides.length === 1) {
    controls.hidden = true
    return
  }

  // Geser dan tombol panah memakai posisi gulir yang sama, termasuk setelah rotasi HP.
  let current = 0
  function updateControls() {
    const step = slides[1].offsetLeft - slides[0].offsetLeft
    if (step <= 0) return
    const index = Math.max(0, Math.min(slides.length - 1, Math.round(list.scrollLeft / step)))
    if (index === current && counter.textContent) return
    current = index
    counter.textContent = `${current + 1} / ${slides.length}`
    previous.disabled = current === 0
    next.disabled = current === slides.length - 1
  }

  function move(direction: number) {
    const target = slides[current + direction]
    if (target) list.scrollTo({ left: target.offsetLeft - slides[0].offsetLeft })
  }

  previous.addEventListener('click', () => move(-1))
  next.addEventListener('click', () => move(1))
  list.addEventListener('scroll', updateControls)
  window.addEventListener('resize', updateControls)
  updateControls()
}
