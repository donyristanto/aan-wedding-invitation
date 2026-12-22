import { wedding } from './config'
import { showEvent } from './event'
import { showGallery } from './gallery'
import { startMusic } from './music'
import { setupGuestForms } from './guests'
import { animateGarden } from './garden'

const cover = document.querySelector<HTMLElement>('#cover')
const openButton = document.querySelector<HTMLButtonElement>('#open-invitation')
const content = document.querySelector<HTMLElement>('#invitation-content')
const scene = document.querySelector<HTMLElement>('.scene')
const profiles = document.querySelector<HTMLElement>('#mempelai')
const groom = document.querySelector<HTMLElement>('#groom')
const bride = document.querySelector<HTMLElement>('#bride')

if (!cover || !openButton || !content || !scene || !profiles || !groom || !bride) {
  throw new Error('Elemen sampul undangan tidak ditemukan.')
}

const couple = `${wedding.groom} & ${wedding.bride}`
document.title = `Undangan Pernikahan ${couple}`
groom.textContent = wedding.groom
bride.textContent = wedding.bride
animateGarden()

for (const role of ['groom', 'bride'] as const) {
  const profile = document.querySelector(`#profile-${role}`)!
  const portrait = profile.querySelector('img')!
  const familyLine = profile.querySelector<HTMLElement>('.profile__family')!
  const { photo, alt, family } = wedding.profiles[role]

  profile.querySelector('h3')!.textContent = wedding[role]
  document.querySelector(`#closing-${role}`)!.textContent = wedding[role]
  familyLine.textContent = family.trim()
  familyLine.hidden = !family.trim()

  const illustrationAlt = portrait.alt
  const showIllustration = () => {
    portrait.alt = illustrationAlt
    portrait.classList.add('portrait--illustration')
    portrait.src = '/pengantin.webp'
  }

  if (photo.trim()) {
    portrait.addEventListener('error', showIllustration, { once: true })
    portrait.alt = alt.trim() || `Foto ${wedding[role]}`
    portrait.src = photo.trim()
  } else {
    showIllustration()
  }
}

function revealOnScroll() {
  const motion = window.matchMedia('(prefers-reduced-motion: reduce)')
  if (motion.matches || !('IntersectionObserver' in window)) return

  const observer = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue
      entry.target.classList.add('entering')
      observer.unobserve(entry.target)
    }
  })

  document.querySelectorAll('[data-reveal]').forEach(element => observer.observe(element))
  motion.addEventListener('change', () => observer.disconnect(), { once: true })
}

openButton.addEventListener('click', async () => {
  openButton.disabled = true
  cover.classList.add('is-opening')
  // Panggil langsung dalam klik pengguna, sebelum menunggu animasi sampul.
  startMusic(wedding.music)

  // Gerakan joglo berakhir paling akhir. CSS meniadakannya saat gerakan dikurangi.
  // Tetap buka undangan jika animasi dibatalkan di tengah jalan.
  await Promise.allSettled(scene.getAnimations().map(animation => animation.finished))
  cover.hidden = true
  content.inert = false
  profiles.hidden = false
  showEvent(wedding.event)
  document.querySelector<HTMLElement>('#cerita')!.hidden = false
  showGallery(wedding.gallery)
  setupGuestForms(wedding.rsvp)
  document.querySelector('footer')!.hidden = false
  revealOnScroll()
  if (!document.activeElement?.closest('.music')) {
    content.focus({ preventScroll: true })
  }
}, { once: true })
