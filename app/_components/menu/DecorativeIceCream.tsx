interface DecorativeIceCreamProps {
  variant: 'mug' | 'sundae'
  className?: string
}

/** Illustrations peintes de la carte. Les repères suivent l'affiche en 700 × 990. */
export function DecorativeIceCream({ variant, className }: DecorativeIceCreamProps) {
  return variant === 'mug' ? <Mug className={className} /> : <Sundae className={className} />
}

/** Contours légèrement irréguliers, comme au pinceau. */
function BrushFilter({ id }: { id: string }) {
  return (
    <filter id={id} x="-5%" y="-5%" width="110%" height="110%">
      <feTurbulence type="fractalNoise" baseFrequency="0.05" numOctaves="3" seed="4" result="noise" />
      <feDisplacementMap in="SourceGraphic" in2="noise" scale="5" xChannelSelector="R" yChannelSelector="G" />
    </filter>
  )
}

function Waffle({ x, y, r, turn }: { x: number; y: number; r: number; turn: number }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${turn}) scale(${r / 30})`}>
      <path d="M-28-8C-30-24-14-31 2-30C20-30 31-18 30 0C31 18 18 30 0 30C-18 31-31 16-28-8Z" fill="#8F4A2B" />
      <path d="M-24-9C-25-21-12-27 2-26C17-26 26-15 25-1C25 14 15 24 0 24C-15 25-26 12-24-9Z" fill="#B96F40" />
      <path d="M-13-15L-3-17L-4-5L-15-4ZM5-17L15-13L17-4L5-5ZM-16 4L-4 4L-3 16L-12 13ZM5 4L17 4L13 14L5 16Z" fill="#7A3B22" />
      <path d="M-20-12C-15-22-4-24 6-23M-21 5C-20 12-16 17-11 20" stroke="#DB9A64" strokeWidth="3" strokeLinecap="round" fill="none" />
    </g>
  )
}

function Mug({ className }: { className?: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 280 296" className={className}>
      <defs>
        <BrushFilter id="menu-brush-mug" />
        <filter id="menu-soft-mug" x="-30%" y="-30%" width="160%" height="160%">
          <feGaussianBlur stdDeviation="5" />
        </filter>
      </defs>
      <circle cx="93" cy="90" r="185" fill="#FFE79C" />
      <g filter="url(#menu-brush-mug)">
        <g transform="translate(70 132) rotate(40)">
          {/* Anse */}
          <path d="M62 24C112 8 126 38 118 78C111 108 88 120 56 114" fill="none" stroke="#8E90B8" strokeWidth="21" strokeLinecap="round" />
          <path d="M62 23C110 8 122 38 114 76C107 104 86 115 56 109" fill="none" stroke="#C5C9E4" strokeWidth="13" strokeLinecap="round" />
          <path d="M72 18C102 12 114 34 110 62" fill="none" stroke="#F1F3FC" strokeWidth="5" strokeLinecap="round" />
          {/* Verre */}
          <path d="M-76-6C-40 6 40 6 76-6C75 40 72 80 66 112C62 142 50 160 26 166L-70 172C-74 110-77 50-76-6Z" fill="#C8695B" />
          <g filter="url(#menu-soft-mug)">
            <path d="M-50 40C-20 30-10 60-30 90C-50 110-60 80-50 40Z" fill="#A34E45" />
            <path d="M8 60C40 50 50 90 30 120C10 140-10 100 8 60Z" fill="#E08E7C" />
            <path d="M-40 130C0 115 20 140 0 175C-30 180-50 160-40 130Z" fill="#DE8877" />
          </g>
          <path d="M64 8C64 50 62 84 56 112" stroke="#EFB3A4" strokeWidth="6" strokeLinecap="round" fill="none" />
          <path d="M-66 24C-65 60-63 90-61 120" stroke="#E9A596" strokeWidth="5" strokeLinecap="round" fill="none" />
          {/* Cornet gaufré */}
          <g transform="translate(47 -58) rotate(6)">
            <path d="M-24-42L40-34C44-32 45-28 43-24L14 54L-28 44Z" fill="#B66F2C" />
            <path d="M-20-37L38-30L11 47L-24 38Z" fill="#EDB25C" />
            <path d="M-8-36L-14 40M8-34L0 44M24-32L12 44M-21-18L34-12M-22 2L27 8M-23 21L20 27" stroke="#C07D33" strokeWidth="4" />
            <path d="M-15-32L32-26" stroke="#FAD592" strokeWidth="3" strokeLinecap="round" />
          </g>
          {/* Chantilly */}
          <path d="M-48-46C-62-62-48-78-36-78C-42-94-26-104-16-102C-18-118-4-126 4-142C12-128 24-118 16-104C32-100 36-86 28-76C42-68 40-50 26-44Z" fill="#E9D9B5" />
          <path d="M-42-50C-52-62-42-73-28-74C-34-88-22-97-9-97C-12-112 0-120 4-134C9-122 17-114 9-101C25-97 29-86 19-76C33-70 32-56 20-50Z" fill="#FFFBEF" />
          <path d="M-30-68C-14-60 4-62 17-74M-12-94C-4-88 4-90 10-99" stroke="#E3CFA4" strokeWidth="4" fill="none" strokeLinecap="round" />
          {/* Gaufrettes */}
          <Waffle x={-50} y={-32} r={27} turn={-20} />
          <Waffle x={42} y={-20} r={27} turn={24} />
          <Waffle x={-5} y={-28} r={34} turn={8} />
          {/* Chocolat */}
          <path d="M3-139C14-130 19-117 10-106C24-104 28-92 18-83C22-74 15-66 7-70C-2-62-10-70-7-78C-18-74-26-82-20-88C-10-86-2-90 2-98C-6-104 6-122 3-139Z" fill="#4A2118" />
          <path d="M8-126C12-119 10-113 5-107M-12-82C-4-82 4-85 10-91" stroke="#8A4A36" strokeWidth="3" fill="none" strokeLinecap="round" />
          <path d="M-79-8C-60-16-48-8-34-8C-18-10-4 0 12-4C32-10 52-12 78-8C82 0 76 7 72 9C72 24 71 40 66 41C60 41 61 24 58 13C52 9 48 12 47 20C46 40 46 65 39 66C32 66 34 40 31 22C29 13 22 13 19 20C18 30 17 38 12 38C6 38 7 26 4 16C-2 10-8 13-9 24C-10 48-9 82-17 83C-25 83-22 50-25 26C-27 15-34 14-37 22C-38 38-38 52-44 52C-51 52-48 34-51 20C-55 12-60 14-62 22C-63 32-64 36-69 35C-75 34-72 16-75 8C-80 4-82-3-79-8Z" fill="#4A2118" />
          <path d="M-68 0C-52-6-42 2-28 0M39 26L39 52M-17 34L-17 68" stroke="#8A4A36" strokeWidth="3.5" fill="none" strokeLinecap="round" />
          <path d="M-62-46C-52-40-46-26-50-14M-20-52C-8-46 0-30-6-12M30-42C42-34 46-22 40-8" stroke="#4A2118" strokeWidth="7" fill="none" strokeLinecap="round" />
        </g>
      </g>
    </svg>
  )
}

const CRUST_NUTS = [
  [474, 834], [490, 850], [503, 836], [517, 857], [530, 839], [545, 858], [557, 838], [571, 850],
  [584, 829], [598, 843], [611, 822], [625, 831], [636, 809], [648, 816], [655, 792], [512, 876],
  [542, 875], [570, 868], [600, 860], [630, 846], [486, 866],
] as const

function Sundae({ className }: { className?: string }) {
  return (
    <svg aria-hidden="true" viewBox="334 562 366 428" className={className}>
      <defs>
        <BrushFilter id="menu-brush-sundae" />
        <filter id="menu-soft-sundae" x="-30%" y="-30%" width="160%" height="160%">
          <feGaussianBlur stdDeviation="7" />
        </filter>
        <clipPath id="menu-glass">
          <path d="M488 850L662 800L696 1000L532 1000Z" />
        </clipPath>
      </defs>
      <circle cx="598" cy="835" r="250" fill="#FFD3D6" />
      <g filter="url(#menu-brush-sundae)">
        {/* Pailles et gaufrette roulée */}
        <path d="M393 662L500 762" stroke="#C78BC4" strokeWidth="21" strokeLinecap="round" />
        <path d="M391 666L496 764" stroke="#E3B4E0" strokeWidth="11" strokeLinecap="round" />
        <path d="M347 708L500 782" stroke="#D98A45" strokeWidth="22" strokeLinecap="round" />
        <path d="M349 704L500 777" stroke="#F8BE7C" strokeWidth="10" strokeLinecap="round" />
        <path d="M368 706L362 727M393 718L386 739M418 730L411 751M443 742L436 763M468 754L461 775" stroke="#6E3A22" strokeWidth="7" strokeLinecap="round" />
        {/* Verre */}
        <path d="M488 850L662 800L696 1000L532 1000Z" fill="#E9B988" />
        <g clipPath="url(#menu-glass)">
          <g filter="url(#menu-soft-sundae)">
            <path d="M590 860C630 840 670 850 690 900L700 1000L640 1000C600 960 570 900 590 860Z" fill="#7A3A2A" />
            <path d="M525 920C550 900 580 920 575 960C565 990 540 990 530 970Z" fill="#B87350" />
            <path d="M600 930C620 920 640 940 630 970C615 985 595 960 600 930Z" fill="#A9604A" />
            <path d="M505 870C530 870 545 890 535 910C520 915 505 895 505 870Z" fill="#F7D9AE" />
          </g>
          <path d="M650 868C660 900 668 935 674 966" stroke="#E8C4B4" strokeWidth="8" strokeLinecap="round" fill="none" />
          <path d="M516 896C522 925 532 955 541 984" stroke="#FBE8CC" strokeWidth="6" strokeLinecap="round" fill="none" />
        </g>
        {/* Chantilly : ombre crème, blanc, puis caramel */}
        <path d="M424 612C416 588 436 566 468 570C500 572 520 586 540 588C566 590 580 612 572 640C602 644 618 668 610 692C640 692 658 712 654 738C672 746 674 772 660 788C610 826 520 846 462 822C446 800 452 776 474 766C444 742 440 690 466 664C484 650 506 654 520 648C508 634 492 640 478 632C462 622 446 604 424 612Z" fill="#EFE5C6" />
        <path d="M429 607C424 588 444 574 470 577C498 580 516 594 534 598C556 602 566 620 556 642C548 658 530 662 514 664C530 672 570 652 584 664C604 678 598 700 580 710C600 706 630 704 640 722C646 736 636 746 624 752C644 750 660 758 654 776C612 812 520 836 470 814C458 796 466 780 484 772C458 752 448 700 470 676C486 660 510 662 522 650C526 630 500 622 484 606C466 594 446 594 429 607Z" fill="#FFFFFF" />
        <path d="M429 610C440 596 460 598 472 610C484 628 506 634 522 648C514 660 494 664 480 660C464 652 462 632 454 616C446 606 438 606 429 610Z" fill="#B9793C" />
        <path d="M444 607C456 610 464 626 472 640C480 648 492 650 502 650C488 636 476 628 468 614C460 606 452 604 444 607Z" fill="#8C5226" />
        <path d="M456 690C462 712 482 726 512 726C540 724 556 706 578 694C560 716 542 734 514 738C484 740 460 724 456 690Z" fill="#C08243" />
        <path d="M484 768C520 772 560 758 590 742C604 734 616 728 626 726C604 748 572 768 536 778C516 784 496 784 484 768Z" fill="#C08243" />
        <path d="M478 738C474 760 486 776 506 788C522 798 532 812 540 826C510 830 476 826 460 814C452 794 460 774 474 764C470 754 472 746 478 738Z" fill="#B9793C" />
        <path d="M480 782C490 788 500 796 506 806M470 798C478 802 484 806 488 812" stroke="#E7B674" strokeWidth="6" strokeLinecap="round" fill="none" />
        <path d="M500 590C524 596 542 608 542 626M556 672C576 672 584 684 576 694M612 716C628 718 632 728 624 736M604 772C622 772 636 766 644 762" stroke="#EDE3C8" strokeWidth="6" strokeLinecap="round" fill="none" />
        {/* Bord chocolat et éclats */}
        <path d="M455 812C480 830 530 836 575 822C615 812 640 790 654 762C664 750 676 760 672 776C676 790 668 798 668 808C666 822 654 822 652 832C646 846 634 842 630 852C622 866 608 858 602 868C592 882 580 870 572 880C562 894 550 880 542 888C530 900 520 886 512 890C500 892 498 878 490 878C478 878 480 864 472 858C460 854 464 842 458 836C450 828 450 818 455 812Z" fill="#35170F" />
        {CRUST_NUTS.map(([x, y], i) => (
          <ellipse key={`${x}-${y}`} cx={x} cy={y} rx={i % 2 ? 5.5 : 4.5} ry="4" transform={`rotate(${i * 37} ${x} ${y})`} fill={i % 3 ? '#A9583E' : '#C57A58'} />
        ))}
      </g>
    </svg>
  )
}
