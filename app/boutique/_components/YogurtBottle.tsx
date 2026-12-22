/** Illustration de remplacement tant que les yaourts à boire n'ont pas de photo. */
export function YogurtBottle({ large }: { large: boolean }) {
  return (
    <svg
      viewBox="0 0 120 220"
      role="img"
      aria-label="Illustration d'une bouteille de yaourt à boire"
      className={`w-auto drop-shadow-[0_14px_12px_rgb(23_36_58/0.2)] transition duration-500 group-hover:-translate-y-1 group-hover:-rotate-2 ${large ? 'h-full' : 'h-[74%]'}`}
    >
      <rect x="38" y="6" width="44" height="26" rx="6" fill="#064A9B" />
      <rect x="38" y="6" width="12" height="26" rx="6" fill="#1685D8" />
      <path d="M42 32h36v14c0 14 24 20 24 46v104c0 10-8 18-18 18H36c-10 0-18-8-18-18V92c0-26 24-32 24-46z" fill="#FFFDF7" />
      <path d="M78 32v14c0 14 24 20 24 46v104c0 10-8 18-18 18H72c10 0 16-8 16-18V94c0-26-22-32-22-48V32z" fill="#E9E1D3" />
      <path d="M18 112c14-9 28 9 42 0s28-9 42 0v56c-14 9-28-9-42 0s-28 9-42 0z" fill="#E05370" />
      <circle cx="46" cy="140" r="13" fill="#FBDC85" />
      <circle cx="74" cy="140" r="13" fill="#FFFFFF" />
      <circle cx="60" cy="132" r="13" fill="#F9C9D2" />
      <path d="M30 98c0-14 10-20 15-28" fill="none" stroke="#fff" strokeWidth="5" strokeLinecap="round" />
    </svg>
  )
}
