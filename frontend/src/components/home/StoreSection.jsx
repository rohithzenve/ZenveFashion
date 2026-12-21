import { Link } from 'react-router-dom'
import { storeContent } from '../../data/siteContent'
import { darkTag, primaryButton } from '../../utils/uiStyles'

function StoreSection() {
  return (
    <section id="store" className="scroll-mt-28 py-20 md:py-[88px]">
      <div className="mx-auto max-w-[1280px] px-6 md:px-14">
        <div className="grid border border-gold-400 bg-white outline outline-gold-400 outline-offset-[6px] md:grid-cols-2">
          <div className="p-8 md:p-16">
            <span className={darkTag}>{storeContent.tag}</span>

            <h2 className="my-4 font-display text-4xl font-medium leading-[1.05] text-forest-900 md:text-[48px]">
              {storeContent.title}
            </h2>

            <p className="mb-7 max-w-sm text-muted">{storeContent.text}</p>

            <Link to="/store" className={primaryButton}>
              {storeContent.buttonLabel}
            </Link>
          </div>

          <div className="min-h-[300px]">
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
  )
}

export default StoreSection