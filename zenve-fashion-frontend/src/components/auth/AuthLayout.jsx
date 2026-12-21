// import { Link } from 'react-router-dom'
// import { ArrowLeft, Check } from 'lucide-react'
// import { authContent } from '../../data/authContent'
// import FallbackImage from '../common/FallbackImage'
// import BrandMark from '../layout/BrandMark'

// function AuthLayout({ children }) {
//   return (
//     <main className="grid min-h-screen lg:grid-cols-[1.05fr_1fr]">
//       <aside className="relative hidden overflow-hidden bg-forest-950 text-white lg:block">
//         <FallbackImage
//           src={authContent.image}
//           fallbackSrc={authContent.fallbackImage}
//           alt=""
//           className="absolute inset-0 h-full w-full object-cover"
//         />
//         <div className="absolute inset-0 bg-forest-950/60" />
//         <div className="absolute inset-0 bg-gradient-to-t from-forest-950 via-forest-950/80 to-forest-950/50" />
//         <div className="pointer-events-none absolute inset-[22px] border border-gold-400/35" />

//         <div className="relative flex h-full flex-col justify-between p-14">
//           <BrandMark />

//           <div className="max-w-md">
//             <h2 className="font-display text-6xl font-medium leading-none text-white drop-shadow-[0_2px_12px_rgba(0,0,0,0.6)]">
//               {authContent.titleLead}
//               <br />
//               <i className="text-gold-400">{authContent.titleAccent}</i>
//             </h2>

//             <ul className="mt-8 space-y-3">
//               {authContent.points.map((point) => (
//                 <li
//                   key={point}
//                   className="flex items-start gap-3 text-white/90"
//                 >
//                   <Check size={18} className="mt-0.5 shrink-0 text-gold-400" />
//                   {point}
//                 </li>
//               ))}
//             </ul>
//           </div>
//         </div>
//       </aside>

//       <section className="flex flex-col bg-ivory">
//         <div className="bg-forest-900 px-5 py-4 lg:hidden">
//           <BrandMark />
//         </div>

//         <div className="flex justify-end px-6 pt-6 md:px-10">
//           <Link
//             to="/"
//             className="inline-flex items-center gap-1.5 text-sm text-muted transition hover:text-forest-900"
//           >
//             <ArrowLeft size={16} />
//             Back to home
//           </Link>
//         </div>

//         <div className="flex flex-1 items-center justify-center px-6 py-10 md:px-10">
//           <div className="w-full max-w-md animate-fade-up">{children}</div>
//         </div>
//       </section>
//     </main>
//   )
// }

// export default AuthLayout

import { Check } from 'lucide-react'
import { authContent } from '../../data/authContent'
import FallbackImage from '../common/FallbackImage'
import BrandMark from '../layout/BrandMark'

function AuthLayout({ children }) {
  return (
    <main className="grid min-h-screen lg:grid-cols-[1fr_1fr]">
      <aside className="relative hidden overflow-hidden bg-forest-950 text-white lg:block">
        <FallbackImage
          src={authContent.image}
          fallbackSrc={authContent.fallbackImage}
          alt=""
          className="absolute inset-0 h-full w-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-forest-950 via-forest-950/55 to-forest-950/70" />
       <div className="pointer-events-none absolute inset-[10px] border border-gold-400/35" />

        <div className="relative flex h-full flex-col justify-between p-14">
          <BrandMark />

          <div className="max-w-md">
            <h2 className="font-display text-3xl font-medium leading-tight text-white">
  <span className="whitespace-nowrap">
    {authContent.titleLead}
  </span>
  <br />
  <i className="text-gold-400">{authContent.titleAccent}</i>
</h2>

            <ul className="mt-8 space-y-3">
              {authContent.points.map((point) => (
                <li
                  key={point}
                  className="flex items-start gap-3 text-[#cfe0d4]"
                >
                  <Check size={18} className="mt-0.5 shrink-0 text-gold-400" />
                  {point}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </aside>

      <section className="flex flex-col bg-ivory">
        <div className="bg-forest-900 px-5 py-4 lg:hidden">
          <BrandMark />
        </div>

        <div className="flex flex-1 items-center justify-center px-6 py-10 md:px-10">
          <div className="w-full max-w-md animate-fade-up">{children}</div>
        </div>

        

        <div className="flex flex-1 items-center justify-start px-8 lg:px-12">
  <div className="w-full max-w-[520px]">
    {children}
  </div>
</div>
      </section>
    </main>
  )
}

export default AuthLayout