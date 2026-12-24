import ChapterDeck from "@/components/sections/chapter-deck"
import Sculpture from "@/components/ui/sculpture"
import { ArrowDownRight, ArrowUpRight } from "lucide-react"
import SocialLinks from "@/components/ui/social-links"
import SmoothLink from "@/components/smooth-link"

function CloudBank() {
  return (
    <svg aria-hidden="true" className="cloud-bank" preserveAspectRatio="none" viewBox="0 0 1440 760">
      <defs>
        <path id="cloud-silhouette" d="M-30 -20 H650 Q720 -2 717 74 C840 60 878 200 793 249 Q826 341 731 382 C813 405 813 504 789 531 Q890 487 938 589 Q1005 574 1034 642 Q1118 600 1165 655 Q1244 602 1295 655 Q1370 541 1480 615 L1480 770 Q1346 828 1273 768 Q1217 841 1107 772 Q1030 830 922 760 Q780 829 690 755 Q594 845 500 764 Q369 836 305 770 Q218 839 145 767 Q39 838 -30 738Z"/>
      </defs>
      <use href="#cloud-silhouette" fill="#bbdef3" transform="translate(26 14)" />
      <use href="#cloud-silhouette" fill="#f6fcff" transform="translate(10 6)" />
      <use href="#cloud-silhouette" fill="currentColor" />
    </svg>
  )
}

// The outline follows the original photo in its native 1044 × 1478 coordinate space.
function CoverPortrait() {
  return (
    <div className="cover-scene">
      <svg className="cover-stars" aria-hidden="true" viewBox="0 0 400 350" fill="var(--icon-cream)">
        <path d="M97 55q1 10 8 11-7 1-8 11-1-10-8-11 7-1 8-11ZM339 139q1 9 7 10-6 1-7 10-1-9-7-10 6-1 7-10ZM58 204q1 8 6 9-5 1-6 9-1-8-6-9 5-1 6-9Z" />
        <circle cx="115" cy="44" r="2" /><circle cx="356" cy="130" r="2" /><circle cx="79" cy="194" r="2" />
      </svg>
      <i className="sky-cloud cover-side-cloud" aria-hidden="true" />
      <i className="sky-cloud cover-high-cloud" aria-hidden="true" />
      <svg className="cover-portrait" viewBox="0 0 1044 1478" role="img" aria-label="Karthik Lal looking up at the sky">
        <defs>
          <path id="portrait-edge" d="M0 1296L75 1235L143 1247L215 1168Q197 1152 224 1142L246 1123L264 1074Q259 1004 294 946L306 915Q301 875 326 844Q329 796 351 786
            Q375 762 420 740Q432 722 454 717Q459 699 472 685L402 572Q380 552 361 521
            C342 528 320 495 324 462Q293 403 298 351Q302 321 352 275Q378 241 406 223
            C425 216 434 224 460 211C488 201 527 217 550 234Q620 299 607 325Q621 363 615 407
            Q621 425 626 474L631 491Q631 494 627 495Q627 516 620 532L634 568
            Q651 556 664 555C705 522 723 486 769 485Q790 479 802 486C864 505 899 570 926 630Q972 727 1044 831V1478H0Z" />
          <clipPath id="portrait-mask"><use href="#portrait-edge" /></clipPath>
          <pattern id="portrait-dots" width="9" height="9" patternUnits="userSpaceOnUse">
            <circle cx="4" cy="4" r="1.8" fill="#101225" opacity=".14" />
          </pattern>
        </defs>
        <use href="#portrait-edge" stroke="#101225" strokeWidth="39" strokeLinejoin="round" />
        <use href="#portrait-edge" stroke="#fff8dd" strokeWidth="26" strokeLinejoin="round" />
        <image href="/user/hero.webp" width="1044" height="1478" clipPath="url(#portrait-mask)" />
        {/* Follow the collar and sleeve cuff inside the shared silhouette. */}
        <path clipPath="url(#portrait-mask)" fill="url(#portrait-dots)"
          d="M180 680H469L479 712Q538 683 582 634Q617 598 636 568L671 463H1044V770L861 913L599 1065L294 1292L180 1120Z" />
        <g stroke="#101225" strokeWidth="6" strokeLinejoin="round" fill="#ffdc4b">
          <path d="M649 246L711 158L735 182Z M677 264L780 229L781 255Z M623 221L640 130L665 137Z" />
        </g>
      </svg>
    </div>
  )
}

export default function HeroSectionStatic() {
  return (
    <section id="home" tabIndex={-1} className="comic-cover">
      <div className="cover-stage">
        <CoverPortrait />
        <CloudBank />
        <Sculpture name="balloon" className="cover-balloon" />
        <i className="sky-cloud cover-cloud" aria-hidden="true" />
        <div className="cover-copy">
          <p className="cover-script">Hey, I’m</p>
          <h1>Karthik <br/><span>Lal!</span></h1>
          <p className="cover-intro"><strong>Linux Kernel, AI &amp; <span>Full-Stack</span></strong> Developer.<br /><strong>Cybersecurity</strong> Expert.</p>
          <div className="cover-actions">
            <SmoothLink href="/#portfolio">Explore work <ArrowDownRight /></SmoothLink>
            <a href="https://drive.google.com/file/d/1y1PklhkLbM9iFLGCOP4dFPj6DzDIzd7u/view?usp=drive_link" target="_blank" rel="noopener noreferrer">
              View CV <ArrowUpRight aria-hidden="true" />
            </a>
          </div>
          <SocialLinks cover />
          <svg className="mobile-cloud-edge" viewBox="0 0 390 46" aria-hidden="true">
            <defs>
              <path id="cloud-edge" d="M-8 -12H398V23Q364 44 336 18C323 31 296 36 275 21C257 44 220 41 206 22C181 45 139 40 124 16C102 32 82 30 65 20Q31 47 -8 23Z" />
            </defs>
            <use href="#cloud-edge" y="5" fill="#bbdef3" stroke="#101225" strokeWidth="2" />
            <use href="#cloud-edge" fill="white" />
          </svg>
        </div>
        <div className="flight-origin" aria-hidden="true" />
        <svg className="flight-path" viewBox="0 0 320 110" fill="none" aria-hidden="true">
          <path d="M5 87 C67 116 196 44 137 25 C74 6 82 148 313 8" stroke="currentColor" strokeWidth="3" strokeDasharray="8 9" strokeLinecap="round" />
        </svg>
      </div>
      <ChapterDeck />
    </section>
  )
}
