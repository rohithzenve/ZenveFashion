import { Link } from 'react-router-dom'
import { darkTag, outlineDarkButton } from '../utils/uiStyles'

function ComingSoonPage({
  title,
  message = 'We are working on this page. It will be available soon.',
}) {
  return (
    <main className="mx-auto flex min-h-[60vh] max-w-[1280px] animate-fade-in flex-col items-center justify-center px-4 py-24 text-center">
      <span className={darkTag}>Coming soon</span>
      <h1 className="my-5 font-display text-5xl font-medium text-forest-900 md:text-[64px]">
        {title}
      </h1>
      <span className="mb-6 block h-px w-14 bg-gold-400" />
      <p className="mb-8 max-w-md text-muted">{message}</p>
      <Link to="/shop" className={outlineDarkButton}>
        Continue shopping
      </Link>
    </main>
  )
}

export default ComingSoonPage