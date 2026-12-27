import './objet-3d.css';

// Objet 3D de la bibliothèque GRC (Blender, fond transparent), posé en décor : le titre voisin porte déjà l'information.
export default function Objet3D({ name, className = '', eager = false, sizes = '160px' }) {
  return <img
    className={`objet-3d ${className}`}
    src={`/objets-3d/${name}-400.webp`}
    srcSet={`/objets-3d/${name}-400.webp 400w, /objets-3d/${name}-1100.webp 1100w`}
    sizes={sizes}
    alt=""
    width="1100"
    height="1100"
    decoding="async"
    loading={eager ? undefined : 'lazy'}
    fetchpriority={eager ? 'high' : undefined}
  />;
}
