type Wish = { name: string, message: string, code: string }
type Guestbook = { writer: string | null, entries: Wish[] }

// Kode hanya membedakan penulis dalam demo. Semua isi tersimpan sebagai teks biasa.
const storageKey = 'undangan.aan.guestbook.v1'
const readError = 'Buku ucapan tidak dapat dibaca. Periksa penyimpanan situs di browser ini.'
const writeError = 'Perubahan gagal disimpan. Periksa izin dan ruang penyimpanan browser ini.'

function readBook(): Guestbook | null {
  try {
    const saved = localStorage.getItem(storageKey)
    if (saved === null) return { writer: null, entries: [] }
    const book: Guestbook = JSON.parse(saved)
    if (!Array.isArray(book.entries) || !book.entries.every(entry =>
      typeof entry?.name === 'string' && entry.name.trim() &&
      typeof entry.message === 'string' && entry.message.trim() &&
      typeof entry.code === 'string' && /^[A-F0-9]{8}$/.test(entry.code)
    )) return null
    if (book.writer !== null && !book.entries.some(entry => entry.code === book.writer)) return null
    return book
  } catch {
    return null
  }
}

function newCode(entries: Wish[]) {
  let code: string
  do {
    code = crypto.getRandomValues(new Uint32Array(1))[0].toString(16).toUpperCase().padStart(8, '0')
  } while (entries.some(entry => entry.code === code))
  return code
}

export function setupGuestbook() {
  const list = document.querySelector<HTMLUListElement>('.wishes')!
  const template = document.querySelector<HTMLTemplateElement>('#wish-row')!
  const hint = document.querySelector('#wish-hint')!
  const [guest, owner] = document.querySelectorAll<HTMLButtonElement>('.wish-modes button')
  const writerPanel = document.querySelector<HTMLDetailsElement>('.writer')!
  const writerInfo = document.querySelector('#writer-info')!
  const newWriter = document.querySelector<HTMLButtonElement>('#new-writer')!
  const writerForm = document.querySelector<HTMLFormElement>('#writer-form')!
  const codeInput = document.querySelector<HTMLInputElement>('#writer-code')!
  const nameInput = document.querySelector<HTMLInputElement>('#wish-name')!
  const result = document.querySelector('#wish-form [role="status"]')!

  // Mode pemilik hanya berlaku di tampilan ini dan selalu mati saat halaman dimuat.
  function render(book: Guestbook | null, asOwner = false) {
    guest.setAttribute('aria-pressed', String(!asOwner))
    owner.setAttribute('aria-pressed', String(asOwner))
    list.replaceChildren()
    writerPanel.hidden = !book?.entries.length
    const writer = book?.entries.find(entry => entry.code === book.writer)
    newWriter.hidden = !writer
    if (writer) {
      const code = document.createElement('code')
      code.textContent = writer.code
      writerInfo.replaceChildren(`Kode untuk ${writer.name}`, code, 'Catat kode ini sebelum berganti penulis. Nama berbeda akan mendapat kode baru.')
    } else {
      writerInfo.textContent = 'Gunakan kode sebelumnya untuk membuka kembali ucapan Anda di browser ini.'
    }

    if (!book || !book.entries.length) {
      hint.textContent = book ? 'Belum ada ucapan di browser ini.' : readError
      return
    }
    if (asOwner) {
      hint.textContent = 'Demo pemilik aktif. Pilih nama untuk membaca ucapan siapa pun.'
    } else {
      hint.textContent = writer
        ? 'Pilih nama bertanda “Anda” untuk membaca ucapan sendiri.'
        : 'Tulis ucapan baru atau gunakan kode penulis sebelumnya.'
    }

    let expanded: HTMLButtonElement | null = null
    const message = document.createElement('p')
    for (const entry of book.entries) {
      const row = template.content.firstElementChild!.cloneNode(true) as HTMLLIElement
      const button = row.querySelector('button')!
      const own = entry.code === book.writer
      const allowed = asOwner || own
      button.querySelector('span')!.textContent = entry.name
      button.querySelector('small')!.hidden = !own
      button.querySelector('.wish-lock')!.toggleAttribute('hidden', allowed)
      button.querySelector('.wish-arrow')!.toggleAttribute('hidden', !allowed)
      button.addEventListener('click', () => {
        const close = expanded === button
        expanded?.setAttribute('aria-expanded', 'false')
        message.remove()
        expanded = null
        if (close) return

        // Isi ucapan lain tidak dimasukkan ke halaman dalam mode tamu.
        message.textContent = allowed ? entry.message : 'Ucapan ini hanya dapat dibuka oleh penulis dan pemilik.'
        row.append(message)
        button.setAttribute('aria-expanded', 'true')
        expanded = button
      })
      list.append(row)
    }
  }

  function persist(book: Guestbook) {
    try {
      localStorage.setItem(storageKey, JSON.stringify(book))
    } catch {
      return false
    }
    render(book)
    return true
  }

  function switchWriter(code: string | null) {
    const book = readBook()
    if (!book) {
      writerInfo.textContent = readError
      return
    }
    const writer = book.entries.find(entry => entry.code === code)
    if (code !== null && !writer) {
      codeInput.setCustomValidity('Kode penulis tidak ditemukan di browser ini.')
      codeInput.reportValidity()
      return
    }
    if (!persist({ ...book, writer: code })) {
      writerInfo.textContent = writeError
      return
    }
    writerPanel.open = false
    codeInput.setCustomValidity('')
    writerForm.reset()
    nameInput.value = writer?.name ?? ''
    nameInput.removeAttribute('aria-invalid')
    result.textContent = writer ? 'Identitas penulis aktif kembali.' : 'Siap menulis sebagai penulis baru.'
    nameInput.focus()
  }

  guest.addEventListener('click', () => render(readBook()))
  owner.addEventListener('click', () => render(readBook(), true))
  newWriter.addEventListener('click', () => switchWriter(null))
  codeInput.addEventListener('input', () => codeInput.setCustomValidity(''))
  writerForm.addEventListener('submit', event => {
    event.preventDefault()
    switchWriter(codeInput.value.trim().toUpperCase())
  })
  window.addEventListener('storage', event => {
    if (event.key !== storageKey && event.key !== null) return
    result.textContent = ''
    codeInput.setCustomValidity('')
    writerForm.reset()
    render(readBook())
  })
  render(readBook())

  return (name: string, message: string) => {
    const book = readBook()
    if (!book) return { ok: false, message: readError }
    // Hanya gunakan kembali kode aktif. Nama yang sama tidak membuka identitas lama.
    const active = book.entries.find(entry => entry.code === book.writer)
    const code = active?.name === name ? active.code : newCode(book.entries)
    book.entries.unshift({ name, message, code })
    if (!persist({ ...book, writer: code })) return { ok: false, message: writeError }
    return { ok: true, message: 'Ucapan tersimpan di browser ini. Catat kode penulis sebelum berganti nama.' }
  }
}
