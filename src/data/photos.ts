// Any image dropped into src/assets/photos is picked up by its file name.
const files = import.meta.glob<string>('../assets/photos/*.{jpg,jpeg,png,webp,JPG,JPEG,PNG}', {
  eager: true,
  query: '?url',
  import: 'default',
})

export function findPhoto(name: string): string | undefined {
  const path = Object.keys(files).find((key) => key.split('/').pop()?.replace(/\.\w+$/, '') === name)
  return path ? files[path] : undefined
}
