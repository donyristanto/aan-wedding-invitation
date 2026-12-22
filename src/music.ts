import type { wedding } from './config'

const states = {
  missing: { action: 'Tidak tersedia', status: 'Musik belum tersedia' },
  loading: { action: 'Jeda', status: 'Memuat musik…' },
  playing: { action: 'Jeda', status: 'Sedang diputar' },
  paused: { action: 'Putar', status: 'Musik dijeda' },
  ended: { action: 'Putar', status: 'Lagu selesai' },
  error: { action: 'Coba lagi', status: 'Musik gagal diputar' },
}

export function startMusic({ title, artist, src }: typeof wedding.music) {
  const player = document.querySelector<HTMLElement>('.music')!
  const audio = player.querySelector('audio')!
  const button = player.querySelector('button')!
  const message = player.querySelector('.music__info span')!
  const label = button.querySelector('.music__action')!
  player.querySelector('strong')!.textContent = `${title} — ${artist}`
  player.hidden = false

  let hideInfo: number | undefined
  function showInfo() {
    window.clearTimeout(hideInfo)
    player.classList.add('show-info')
    hideInfo = window.setTimeout(() => player.classList.remove('show-info'), 4000)
  }

  function update(state: keyof typeof states) {
    if (player.dataset.state === state) return
    const { action, status } = states[state]
    player.dataset.state = state
    label.textContent = action
    button.setAttribute('aria-label', `${action} — ${title}`)
    message.textContent = status
    if (state === 'error' || state === 'missing') showInfo()
  }

  button.addEventListener('focus', showInfo)
  button.addEventListener('mouseenter', showInfo)
  button.addEventListener('keydown', event => {
    if (event.key === 'Escape') player.classList.remove('show-info')
  })
  button.addEventListener('blur', () => player.classList.remove('show-info'))

  if (!src.trim()) {
    button.disabled = true
    update('missing')
    return
  }

  // Periksa keadaan terkini juga untuk perintah dari kontrol media perangkat
  // dan event yang baru diproses sesudah tamu menekan tombol beberapa kali.
  function sync() {
    if (audio.error) return update('error')
    if (audio.ended) return update('ended')
    if (audio.paused) return update('paused')
    if (audio.seeking || audio.readyState < audio.HAVE_FUTURE_DATA) return update('loading')
    update('playing')
  }

  for (const event of ['play', 'playing', 'pause', 'waiting', 'seeking', 'seeked', 'ended', 'error', 'emptied']) {
    audio.addEventListener(event, sync)
  }

  let request = 0
  async function play() {
    const current = ++request
    if (!audio.src || audio.error) audio.src = src.trim()
    update('loading')
    try {
      await audio.play()
      if (current === request) sync()
    } catch (error) {
      if (current !== request) return
      if (error instanceof DOMException && error.name === 'AbortError') sync()
      else update('error')
    }
  }

  button.addEventListener('click', () => {
    showInfo()
    if (audio.paused || audio.error || player.dataset.state === 'error') {
      void play()
    } else {
      request++
      audio.pause()
      sync()
    }
  })
  void play()
}
