import { Link } from 'react-router-dom'
import { ShoppingBag } from 'lucide-react'
import { primaryButton } from '../../utils/uiStyles'

function EmptyCart() {
  return (
    <div className="flex flex-col items-center py-24 text-center">
      <ShoppingBag size={40} className="text-gold-400" />
      <h2 className="mt-4 font-display text-4xl font-medium text-forest-900">
        Your bag is empty
      </h2>
      <p className="mb-8 mt-2 text-muted">
        Add a few pieces to see them here.
      </p>
      <Link to="/shop" className={primaryButton}>
        Continue shopping
      </Link>
    </div>
  )
}

export default EmptyCart