import Image from "next/image";

/**
 * The signature V. One photograph, clipped to a V, with teal glass bands along the right arm.
 * There are two drawings: a wide one, and a tighter one recomposed for small screens.
 * CSS picks the clip path and the matching overlay.
 */
export function HeroVisual() {
  return (
    <div className="v">
      <svg width="0" height="0" className="v-defs" aria-hidden="true">
        <defs>
          <clipPath id="v-wide" clipPathUnits="objectBoundingBox">
            <path transform="scale(0.00079554 0.00099800)" d="M94 293H308Q338 293 354 322L482 553L812 0H1257V265L818 1002H472Z" />
          </clipPath>
          <clipPath id="v-tall" clipPathUnits="objectBoundingBox">
            <path transform="scale(0.00266667 0.00238095)" d="M6 62H72Q86 62 93 76L193 276L331 0H375V160L245 420H185Z" />
          </clipPath>
        </defs>
      </svg>

      <svg className="v-back v-wide" viewBox="0 0 1257 1002" preserveAspectRatio="none" aria-hidden="true">
        <defs>
          <linearGradient id="vb1" x1="0" y1="1" x2="1" y2="0"><stop stopColor="#8fd6d8" stopOpacity=".75" /><stop offset="1" stopColor="#d9eef2" stopOpacity=".5" /></linearGradient>
          <linearGradient id="vb2" x1="0" y1="1" x2="1" y2="0"><stop stopColor="#5fc1c6" stopOpacity=".8" /><stop offset=".8" stopColor="#e8f4f7" stopOpacity=".3" /></linearGradient>
        </defs>
        <path fill="url(#vb1)" d="M264 610L30 1002H167L326 736Z" />
        <path fill="url(#vb2)" d="M326 736L167 1002H472Z" />
      </svg>

      <div className="v-photo">
        <Image src="/images/skyline-hero.webp" alt="Modern city skyline at sunrise, reflected in calm water" fill preload sizes="(max-width: 1024px) 100vw, 58vw" />
      </div>

      <svg className="v-front v-wide" viewBox="0 0 1257 1002" preserveAspectRatio="none" aria-hidden="true">
        <defs>
          <linearGradient id="vf1" x1=".8" y1="0" x2=".2" y2="1"><stop stopColor="#1193a5" stopOpacity=".92" /><stop offset=".6" stopColor="#7cc6d2" stopOpacity=".6" /><stop offset="1" stopColor="#fff" stopOpacity="0" /></linearGradient>
          <linearGradient id="vf2" x1=".9" y1="0" x2=".1" y2="1"><stop stopColor="#e6f4f8" stopOpacity=".86" /><stop offset="1" stopColor="#d8eef2" stopOpacity=".55" /></linearGradient>
          <linearGradient id="vf3" x1=".9" y1="0" x2=".1" y2="1"><stop stopColor="#04808a" /><stop offset=".45" stopColor="#10aeaa" /><stop offset="1" stopColor="#8fdcd6" /></linearGradient>
          <linearGradient id="vf4" x1="0" y1="0" x2=".5" y2="1"><stop stopColor="#4cc3b9" stopOpacity=".85" /><stop offset=".55" stopColor="#1d8ea1" stopOpacity=".35" /><stop offset="1" stopColor="#1d8ea1" stopOpacity="0" /></linearGradient>
        </defs>
        <path fill="url(#vf4)" d="M94 293H308Q338 293 354 322L482 553L460 650H303Z" />
        <path className="v-band b1" fill="url(#vf1)" d="M812 0H916L540 632L482 553Z" />
        <path className="v-band b2" fill="url(#vf2)" d="M1257 145V265L818 1002H754Z" />
        <path className="v-band b3" fill="url(#vf3)" d="M1257 265V525L974 1002H818Z" />
      </svg>

      <svg className="v-front v-tall" viewBox="0 0 375 420" aria-hidden="true">
        <path fill="url(#vb1)" d="M103 255L20 420H70L128 306Z" />
        <path fill="url(#vb2)" d="M128 306L70 420H185Z" />
        <path fill="url(#vf4)" d="M6 62H72Q86 62 93 76L193 276L182 316H132Z" />
        <path className="v-band b1" fill="url(#vf1)" d="M331 0H366L211 312L193 276Z" />
        <path className="v-band b2" fill="url(#vf2)" d="M375 112V160L245 420H221Z" />
        <path className="v-band b3" fill="url(#vf3)" d="M375 160V268L299 420H245Z" />
      </svg>
    </div>
  );
}
