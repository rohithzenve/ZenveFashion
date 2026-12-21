// import { Link, useParams } from 'react-router-dom'
// import { ChevronRight } from 'lucide-react'
// import useProductDetail from '../hooks/useProductDetail'
// import { outlineDarkButton } from '../utils/uiStyles'
// import ProductGallery from '../components/product/ProductGallery'
// import ProductInfo from '../components/product/ProductInfo'
// import RelatedProducts from '../components/product/RelatedProducts'

// function DetailSkeleton() {
//   return (
//     <div className="grid animate-pulse gap-8 lg:grid-cols-2 lg:gap-14">
//       <div className="aspect-[4/5] bg-ivory" />
//       <div className="space-y-4">
//         <div className="h-4 w-1/3 bg-ivory" />
//         <div className="h-10 w-3/4 bg-ivory" />
//         <div className="h-6 w-1/2 bg-ivory" />
//         <div className="h-24 w-full bg-ivory" />
//         <div className="h-12 w-full bg-ivory" />
//       </div>
//     </div>
//   )
// }

// function MessageBlock({ title, message }) {
//   return (
//     <div className="py-24 text-center">
//       <h1 className="font-display text-4xl font-medium text-forest-900">
//         {title}
//       </h1>
//       <p className="mb-8 mt-2 text-muted">{message}</p>
//       <Link to="/shop" className={outlineDarkButton}>
//         Back to shop
//       </Link>
//     </div>
//   )
// }

// function ProductDetailPage() {
//   const { productId } = useParams()
//   const { product, isLoading, errorMessage } = useProductDetail(productId)

//   return (
//     <main className="mx-auto max-w-[1280px] px-4 py-8 md:px-14 md:py-12">
//       {isLoading && <DetailSkeleton />}

//       {!isLoading && errorMessage && (
//         <MessageBlock title="Something went wrong" message={errorMessage} />
//       )}

//       {!isLoading && !errorMessage && !product && (
//         <MessageBlock
//           title="Product not found"
//           message="This product is not available right now."
//         />
//       )}

//       {!isLoading && product && (
//         <>
//           <nav className="mb-6 flex items-center gap-2 text-sm text-muted">
//             <Link to="/shop" className="transition hover:text-forest-900">
//               Shop
//             </Link>
//             <ChevronRight size={14} />
//             <span className="truncate text-forest-900">{product.name}</span>
//           </nav>

//           <div className="grid gap-8 lg:grid-cols-2 lg:gap-14">
//             <ProductGallery
//               key={product.id}
//               images={product.images}
//               name={product.name}
//             />
//             <ProductInfo key={product.id} product={product} />
//           </div>

//           <RelatedProducts product={product} />
//         </>
//       )}
//     </main>
//   )
// }

// export default ProductDetailPage
import { Link, useParams } from 'react-router-dom'
import { ChevronRight } from 'lucide-react'
import useProductDetail from '../hooks/useProductDetail'
import { outlineDarkButton } from '../utils/uiStyles'
import ProductGallery from '../components/product/ProductGallery'
import ProductInfo from '../components/product/ProductInfo'
import RelatedProducts from '../components/product/RelatedProducts'

function DetailSkeleton() {
  return (
    <div className="grid animate-pulse gap-8 lg:grid-cols-2 lg:gap-14">
      <div className="aspect-[4/5] bg-ivory" />
      <div className="space-y-4">
        <div className="h-4 w-1/3 bg-ivory" />
        <div className="h-10 w-3/4 bg-ivory" />
        <div className="h-6 w-1/2 bg-ivory" />
        <div className="h-24 w-full bg-ivory" />
        <div className="h-12 w-full bg-ivory" />
      </div>
    </div>
  )
}

function MessageBlock({ title, message }) {
  return (
    <div className="py-24 text-center">
      <h1 className="font-display text-4xl font-medium text-forest-900">
        {title}
      </h1>
      <p className="mb-8 mt-2 text-muted">{message}</p>
      <Link to="/shop" className={outlineDarkButton}>
        Back to shop
      </Link>
    </div>
  )
}

function ProductDetailPage() {
  const { productId } = useParams()
  const { product, isLoading, errorMessage } = useProductDetail(productId)

  return (
    <main className="mx-auto max-w-[1280px] px-4 py-8 md:px-14 md:py-12">
      {isLoading && <DetailSkeleton />}

      {!isLoading && errorMessage && (
        <MessageBlock title="Something went wrong" message={errorMessage} />
      )}

      {!isLoading && !errorMessage && !product && (
        <MessageBlock
          title="Product not found"
          message="This product is not available right now."
        />
      )}

      {!isLoading && product && (
        <>
          <nav className="mb-6 flex items-center gap-2 text-sm text-muted">
            <Link to="/shop" className="transition hover:text-forest-900">
              Shop
            </Link>
            <ChevronRight size={14} />
            <span className="truncate text-forest-900">{product.name}</span>
          </nav>

          <div className="grid items-start gap-8 lg:grid-cols-2 lg:gap-14">
            <div className="lg:sticky lg:top-28">
              <ProductGallery
                key={product.id}
                images={product.images}
                name={product.name}
              />
            </div>
            <ProductInfo key={product.id} product={product} />
          </div>

          <RelatedProducts product={product} />
        </>
      )}
    </main>
  )
}

export default ProductDetailPage