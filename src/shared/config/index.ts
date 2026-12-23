export const contacts = {
  telegram: import.meta.env.VITE_TELEGRAM_USERNAME?.trim().replace(/^@/, '') ?? 'Dasha_Martiin',
  email: import.meta.env.VITE_CONTACT_EMAIL?.trim() || '79209277427@yandex.ru',
}

export const showreelUrl = import.meta.env.VITE_SHOWREEL_URL?.trim()

export const links = {
  about: '?view=about',
  brief: '?view=brief',
  project: (slug: string) => `?project=${encodeURIComponent(slug)}`,
}
