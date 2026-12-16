import { Link } from 'react-router-dom'
import { heroContent } from '../../data/siteContent'
import {
  goldTag,
  outlineGoldButton,
  primaryButton,
} from '../../utils/uiStyles'

function HeroSection() {
  return (
    <section className="relative min-h-[560px] overflow-hidden bg-forest-950 text-white md:min-h-[660px]">
      <img
        src={heroContent.image}
        alt="Twin look"
        className="absolute inset-0 h-full w-full object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-forest-950/90 via-forest-950/60 to-forest-950/25" />
      <div className="pointer-events-none absolute inset-[22px] border border-gold-400/35" />

      <div className="relative mx-auto flex min-h-[560px] max-w-[1280px] items-center px-10 py-24 md:min-h-[660px] md:px-20">
        <div className="max-w-xl animate-fade-up">
          <span className={goldTag}>{heroContent.tag}</span>

          <h1 className="mb-6 mt-5 font-display text-5xl font-medium leading-none text-white md:text-[78px]">
            {heroContent.titleLead}
            <br />
            <i className="text-gold-400">{heroContent.titleAccent}</i>
          </h1>

          <p className="mb-9 max-w-[430px] text-base text-[#b9c9be]">
            {heroContent.description}
          </p>

          <div className="flex flex-wrap gap-3">
            <Link to="/shop?audience=twin" className={primaryButton}>
              Shop twinning
            </Link>
            <a href="#store" className={outlineGoldButton}>
              Visit our store
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}

export default HeroSection