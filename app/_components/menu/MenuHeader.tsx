import { DecorativeIceCream } from './DecorativeIceCream'

/** Titre « NOS GLACES » lettré à la main : pleins épais et déliés fins, comme sur l'affiche. */
export function MenuHeader() {
  return (
    <div className="menu-header">
      <DecorativeIceCream variant="mug" className="menu-mug" />
      <h2 className="sr-only">Nos glaces : la carte et les prix</h2>
      <svg aria-hidden="true" viewBox="280 92 348 198" className="menu-title" fill="none" strokeLinecap="round" strokeLinejoin="round">
        <g stroke="#A65E62" strokeWidth="6">
          <path d="M292 116L316 236L317 113" />
          <path d="M343 113C325 113 328 145 328 176C328 210 326 239 343 239C360 239 358 210 358 176C358 145 361 113 343 113Z" />
          <path d="M392 124C387 108 369 110 369 138C369 170 393 176 393 208C393 242 371 246 367 226" />
          <path d="M447 124C441 108 420 108 420 176C420 244 448 246 448 216L448 182L436 182" />
          <path d="M463 238L482 238" />
          <path d="M491 239L493 146C494 104 518 104 520 146M493 188L520 187" />
          <path d="M557 118C540 106 533 134 533 176C533 222 540 246 558 234" />
          <path d="M571 115L589 112M571 175L586 173M571 238L589 238" />
          <path d="M620 124C615 108 598 110 598 138C598 170 621 176 621 208C621 242 600 246 596 226" />
        </g>
        <g stroke="#A65E62" strokeWidth="12">
          <path d="M291 116L292 236" />
          <path d="M463 115L463 235" />
          <path d="M571 117L570 235" />
        </g>
        {/* Pleins effilés */}
        <g fill="#A65E62">
          <path d="M337 114C321 128 320 224 337 238C339 210 339 142 337 114Z" />
          <path d="M369 136C368 170 389 178 393 216C402 180 381 168 369 136Z" />
          <path d="M431 116C413 132 412 220 431 237C434 210 434 142 431 116Z" />
          <path d="M512 118C526 128 526 160 527 235C527 243 515 243 515 235L515 146Z" />
          <path d="M541 117C526 132 525 220 542 236C545 210 545 142 541 117Z" />
          <path d="M598 136C597 170 617 178 621 216C630 180 610 168 598 136Z" />
        </g>
      </svg>
    </div>
  )
}
