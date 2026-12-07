// Préfixe les fichiers de /public avec le chemin de base du site
// (« / » en local, « /Portfolio/ » sur GitHub Pages)
export const asset = (path) => import.meta.env.BASE_URL + path.replace(/^\//, '')
