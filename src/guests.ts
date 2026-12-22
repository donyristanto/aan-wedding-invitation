import type { wedding } from './config'
import { setupGuestbook } from './guestbook'

type Rsvp = { name: string, attendance: string }
type FormResult = { ok: boolean, message: string }

const rsvpKey = 'undangan.aan.rsvp.v1'

// Bedakan daftar kosong dari data yang gagal dibaca agar data lama tidak tertimpa.
function readRsvps(options: string[]): Rsvp[] | null {
  try {
    const stored = localStorage.getItem(rsvpKey)
    if (stored === null) return []
    const entries: unknown = JSON.parse(stored)
    if (!Array.isArray(entries) || !entries.every(entry =>
      typeof entry?.name === 'string' && entry.name.trim() && options.includes(entry.attendance)
    )) return null
    return entries
  } catch {
    return null
  }
}

function showRsvps(entries: Rsvp[] | null) {
  const table = document.querySelector<HTMLTableElement>('.rsvp-demo table')!
  const status = document.querySelector<HTMLElement>('.rsvp-demo__status')!
  const body = table.tBodies[0]
  body.replaceChildren()
  table.hidden = !entries?.length
  if (!entries) {
    status.textContent = 'Daftar RSVP tidak dapat dibaca. Periksa penyimpanan situs di browser ini.'
    return
  }
  if (!entries.length) {
    status.textContent = 'Belum ada RSVP yang tersimpan di browser ini.'
    return
  }

  const attending = entries.filter(entry => entry.attendance === 'Hadir').length
  status.textContent = `Hadir ${attending} · Tidak hadir ${entries.length - attending}`
  for (const entry of entries) {
    const row = body.insertRow()
    row.insertCell().textContent = entry.name
    row.insertCell().textContent = entry.attendance
  }
}

function setupForm(form: HTMLFormElement, onValid: () => FormResult) {
  const result = form.querySelector<HTMLElement>('[role="status"]')!
  const fields = form.querySelectorAll<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>('input, textarea, select')
  form.noValidate = true

  form.addEventListener('input', event => {
    result.textContent = ''
    if (event.target instanceof HTMLElement) event.target.removeAttribute('aria-invalid')
  })

  form.addEventListener('submit', event => {
    event.preventDefault()
    for (const field of fields) {
      if (!field.required || field.value.trim()) continue
      field.setAttribute('aria-invalid', 'true')
      result.textContent = field instanceof HTMLSelectElement
        ? 'Pilih salah satu jawaban kehadiran.'
        : field instanceof HTMLTextAreaElement ? 'Tulis ucapan Anda terlebih dahulu.' : 'Isi nama Anda terlebih dahulu.'
      field.focus()
      return
    }

    const response = onValid()
    result.textContent = response.message
    if (response.ok) form.reset()
  })
}

export function setupGuestForms({ name, attendance }: typeof wedding.rsvp) {
  const rsvp = document.querySelector<HTMLFormElement>('#rsvp-form')!
  const wishes = document.querySelector<HTMLFormElement>('#wish-form')!
  const guestName = rsvp.querySelector('input')!
  const select = rsvp.querySelector('select')!
  rsvp.querySelector('#rsvp-name-label')!.textContent = name.label
  guestName.placeholder = name.placeholder
  rsvp.querySelector('#attendance-label')!.textContent = attendance.label
  const placeholder = new Option(attendance.placeholder, '', true, true)
  placeholder.disabled = true
  placeholder.hidden = true
  select.add(placeholder)
  for (const option of attendance.options) select.add(new Option(option, option))

  showRsvps(readRsvps(attendance.options))
  window.addEventListener('storage', event => {
    if (event.key === rsvpKey || event.key === null) showRsvps(readRsvps(attendance.options))
  })

  setupForm(rsvp, () => {
    if (!attendance.options.includes(select.value)) {
      return { ok: false, message: 'Pilih salah satu jawaban kehadiran.' }
    }
    const entries = readRsvps(attendance.options)
    if (!entries) {
      return { ok: false, message: 'RSVP belum disimpan karena data lokal tidak dapat dibaca.' }
    }
    entries.unshift({ name: guestName.value.trim(), attendance: select.value })
    try {
      localStorage.setItem(rsvpKey, JSON.stringify(entries))
    } catch {
      return { ok: false, message: 'RSVP gagal disimpan. Periksa izin dan ruang penyimpanan browser ini.' }
    }
    showRsvps(entries)
    return {
      ok: true,
      message: `RSVP “${select.value}” tersimpan di browser ini. Data tidak dikirim secara online.`,
    }
  })

  const saveWish = setupGuestbook()
  setupForm(wishes, () => saveWish(
    wishes.querySelector('input')!.value.trim(),
    wishes.querySelector('textarea')!.value.trim(),
  ))

  document.querySelector<HTMLElement>('#rsvp')!.hidden = false
  document.querySelector<HTMLElement>('#ucapan')!.hidden = false
}
