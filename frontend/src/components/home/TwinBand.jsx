import { Link } from "react-router-dom";
import { twinBandContent } from "../../data/siteContent";
import { goldTag, primaryButton } from "../../utils/uiStyles";

function TwinBand() {
  return (
    <section className="grid bg-forest-950 text-white md:grid-cols-2">
      <div className="flex flex-col justify-center p-6 md:p-12">
        <div>
          <span className={goldTag}>{twinBandContent.tag}</span>

          <h2 className="my-3.5 font-display text-4xl font-medium leading-[1.05] text-white md:text-[46px]">
            {twinBandContent.title}
          </h2>

          <ul className="mb-6">
            {twinBandContent.points.map((point) => (
              <li
                key={point}
                className="flex items-center gap-3 py-1 text-[#b9c9be]"
              >
                <span className="h-px w-[18px] bg-gold-400" />
                {point}
              </li>
            ))}
          </ul>

          <Link to="/shop?audience=twin" className={primaryButton}>
            {twinBandContent.buttonLabel}
          </Link>
        </div>
      </div>

      <div className="min-h-[280px] md:min-h-[380px]">
        <img
          src={twinBandContent.image}
          alt="Twinning set"
          loading="lazy"
          className="h-full w-full object-cover"
        />
      </div>
    </section>
  );
}

export default TwinBand;
