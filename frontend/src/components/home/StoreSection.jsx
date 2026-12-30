import { Link } from "react-router-dom";
import { storeContent } from "../../data/siteContent";
import { darkTag, primaryButton } from "../../utils/uiStyles";

function StoreSection() {
  return (
    <section id="store" className="scroll-mt-28 py-10 md:py-12">
      <div className="mx-auto max-w-[1280px] px-4 md:px-10">
        <div className="grid border border-gold-400 bg-white outline outline-gold-400 outline-offset-[6px] md:grid-cols-2">
          <div className="flex flex-col justify-center p-6 md:p-10">
            <div>
              <span className={darkTag}>{storeContent.tag}</span>

              <h2 className="my-3.5 font-display text-4xl font-medium leading-[1.05] text-forest-900 md:text-[44px]">
                {storeContent.title}
              </h2>

              <p className="mb-6 max-w-sm text-muted">{storeContent.text}</p>

              <Link to="/store" className={primaryButton}>
                {storeContent.buttonLabel}
              </Link>
            </div>
          </div>

          <div className="min-h-[260px]">
            <img
              src={storeContent.image}
              alt="Store"
              loading="lazy"
              className="h-full w-full object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

export default StoreSection;
