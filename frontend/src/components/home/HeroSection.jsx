import { Link } from "react-router-dom";
import { heroContent } from "../../data/siteContent";
import {
  goldTag,
  outlineGoldButton,
  primaryButton,
} from "../../utils/uiStyles";
import FallbackImage from "../common/FallbackImage";

function HeroSection() {
  return (
    <section className="relative min-h-[460px] overflow-hidden bg-forest-950 text-white md:min-h-[540px]">
      <FallbackImage
        src={heroContent.image}
        fallbackSrc={heroContent.fallbackImage}
        alt="Twin look"
        className="absolute inset-0 h-full w-full object-cover"
      />
      <div className="absolute inset-0 bg-black/35" />
      <div className="absolute inset-0 bg-gradient-to-r from-forest-950/95 via-forest-950/75 to-forest-950/35" />
      <div className="pointer-events-none absolute inset-3.5 z-10 border border-gold-400/35 md:inset-[18px]" />

      <div className="relative z-10 mx-auto flex min-h-[460px] max-w-[1280px] items-center px-6 py-14 md:min-h-[540px] md:px-14 md:py-16">
        <div className="max-w-xl animate-fade-up drop-shadow-[0_2px_10px_rgba(0,0,0,0.45)]">
          <span className={goldTag}>{heroContent.tag}</span>

          <h1 className="mb-4 mt-4 font-display text-5xl font-medium leading-none text-white md:text-[72px]">
            {heroContent.titleLead}
            <br />
            <i className="text-gold-400">{heroContent.titleAccent}</i>
          </h1>

          <p className="mb-7 max-w-[430px] text-base text-[#e3ece6]">
            {heroContent.description}
          </p>

          <div className="flex flex-wrap gap-3">
            <Link to="/shop?audience=twin" className={primaryButton}>
              Shop twinning
            </Link>
            <Link to="/store" className={outlineGoldButton}>
              Visit our store
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

export default HeroSection;
