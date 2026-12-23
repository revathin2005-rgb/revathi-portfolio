// Picks up your photo and resume automatically if the files exist.
const photos = import.meta.glob('../assets/photo.{jpg,jpeg,png,webp}', { eager: true, query: '?url', import: 'default' })
const resumes = import.meta.glob('../assets/resume.pdf', { eager: true, query: '?url', import: 'default' })

export const photoUrl = Object.values(photos)[0] ?? null
export const resumeUrl = Object.values(resumes)[0] ?? null
