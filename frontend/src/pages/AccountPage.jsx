// import { useState } from 'react'
// import { Navigate, useNavigate, useSearchParams } from 'react-router-dom'

// import useAuth from '../hooks/useAuth'
// import usePets from '../hooks/usePets'

// import PetsPanel from '../components/account/PetsPanel'
// import OrdersPanel from '../components/account/OrdersPanel'
// import AddressesPanel from '../components/account/AddressesPanel'
// import ProfilePanel from '../components/account/ProfilePanel'

// const tabs = [
//   { id: 'profile', label: 'My profile' },
//   { id: 'pets', label: 'My pets' },
//   { id: 'orders', label: 'Orders' },
//   { id: 'addresses', label: 'Addresses' },
// ]

// function AccountPage() {
//   const navigate = useNavigate()
//   const [searchParams, setSearchParams] = useSearchParams()

//   const { user, isAuthenticated, logout } = useAuth()
//   const [updatedUser, setUpdatedUser] = useState(null)

//   const currentUser = updatedUser ? { ...user, ...updatedUser } : user

//   const { pets, addPet, removePet } = usePets(
//     currentUser?.userId ?? currentUser?.id,
//   )

//   if (!isAuthenticated) {
//     return <Navigate to="/login" replace />
//   }

//   const requestedTab = searchParams.get('tab')
//   const activeTab = tabs.some((tab) => tab.id === requestedTab)
//     ? requestedTab
//     : 'profile'

//   const handleLogout = async () => {
//     await logout();
//     navigate("/login", { replace: true });
//   };

//   return (
//     <main className="mx-auto w-full max-w-[1440px] px-4 py-8 sm:px-6 lg:px-10 lg:py-12">
//       <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-[280px_minmax(0,1fr)] lg:gap-12 xl:grid-cols-[300px_minmax(0,1fr)] xl:gap-16">
//         <aside className="min-w-0 lg:sticky lg:top-8">
//           <div className="mb-6 border-b border-[#e8e3d9] pb-6">
//             <h2 className="break-words font-display text-3xl leading-tight text-[#193d31]">
//               {currentUser?.fullName || 'My account'}
//             </h2>

//             <div className="mt-3 space-y-1 text-sm text-[#77766d]">
//               <p className="break-all">{currentUser?.email}</p>
//               {currentUser?.phone && (
//                 <p className="tabular-nums">{currentUser.phone}</p>
//               )}
//             </div>
//           </div>

//           <nav
//             aria-label="Account navigation"
//             className="flex gap-2 overflow-x-auto pb-2 lg:block lg:overflow-visible lg:pb-0"
//           >
//             {tabs.map((tab) => {
//               const active = activeTab === tab.id

//               return (
//                 <button
//                   key={tab.id}
//                   type="button"
//                   aria-current={active ? 'page' : undefined}
//                   onClick={() => setSearchParams({ tab: tab.id })}
//                   className={`
//                     shrink-0 whitespace-nowrap border-b-2 px-3 py-3
//                     text-left text-sm transition-colors
//                     lg:block lg:w-full lg:border-b lg:px-0
//                     ${
//                       active
//                         ? 'border-[#b99a68] font-semibold text-[#193d31]'
//                         : 'border-transparent text-[#77766d] hover:text-[#193d31] lg:border-[#e8e3d9]'
//                     }
//                   `}
//                 >
//                   {tab.label}
//                 </button>
//               )
//             })}

//             <button
//               type="button"
//               onClick={handleLogout}
//               className="shrink-0 whitespace-nowrap border-b-2 border-transparent px-3 py-3 text-left text-sm text-[#77766d] hover:text-[#a34c42] lg:block lg:w-full lg:border-b lg:border-[#e8e3d9] lg:px-0"
//             >
//               Sign out
//             </button>
//           </nav>
//         </aside>

//         <div className="min-w-0">
//           {activeTab === 'profile' && (
//             <ProfilePanel
//               user={currentUser}
//               onProfileUpdated={setUpdatedUser}
//             />
//           )}

//           {activeTab === 'pets' && (
//             <PetsPanel pets={pets} onAdd={addPet} onRemove={removePet} />
//           )}

//           {activeTab === 'orders' && (
//             <section>
//               <h1 className="mb-6 font-display text-4xl font-medium text-[#193d31] md:text-5xl">
//                 Your orders.
//               </h1>
//               <OrdersPanel />
//             </section>
//           )}

//           {activeTab === 'addresses' && <AddressesPanel />}
//         </div>
//       </div>
//     </main>
//   )
// }

// export default AccountPage

import { useState } from "react";
import { Navigate, useNavigate, useSearchParams } from "react-router-dom";

import useAuth from "../hooks/useAuth";
import usePets from "../hooks/usePets";

import PetsPanel from "../components/account/PetsPanel";
import OrdersPanel from "../components/account/OrdersPanel";
import AddressesPanel from "../components/account/AddressesPanel";
import ProfilePanel from "../components/account/ProfilePanel";
import ConfirmDialog from "../components/common/ConfirmDialog";

const tabs = [
  { id: "profile", label: "My profile" },
  { id: "pets", label: "My pets" },
  { id: "orders", label: "Orders" },
  { id: "addresses", label: "Addresses" },
];

function AccountPage() {
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();

  const { user, isAuthenticated, logout } = useAuth();
  const [updatedUser, setUpdatedUser] = useState(null);
  const [isConfirmingLogout, setIsConfirmingLogout] = useState(false);

  const currentUser = updatedUser ? { ...user, ...updatedUser } : user;

  const { pets, addPet, removePet } = usePets(
    currentUser?.userId ?? currentUser?.id,
  );

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  const requestedTab = searchParams.get("tab");
  const activeTab = tabs.some((tab) => tab.id === requestedTab)
    ? requestedTab
    : "profile";

  const handleConfirmLogout = async () => {
    setIsConfirmingLogout(false);
    await logout();
    navigate("/login", { replace: true });
  };

  return (
    <main className="mx-auto w-full max-w-[1440px] px-4 py-8 sm:px-6 lg:px-10 lg:py-12">
      <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-[280px_minmax(0,1fr)] lg:gap-12 xl:grid-cols-[300px_minmax(0,1fr)] xl:gap-16">
        <aside className="min-w-0 lg:sticky lg:top-8">
          <div className="mb-6 border-b border-[#e8e3d9] pb-6">
            <h2 className="break-words font-display text-3xl leading-tight text-[#193d31]">
              {currentUser?.fullName || "My account"}
            </h2>

            <div className="mt-3 space-y-1 text-sm text-[#77766d]">
              <p className="break-all">{currentUser?.email}</p>
              {currentUser?.phone && (
                <p className="tabular-nums">{currentUser.phone}</p>
              )}
            </div>
          </div>

          <nav
            aria-label="Account navigation"
            className="flex gap-2 overflow-x-auto pb-2 lg:block lg:overflow-visible lg:pb-0"
          >
            {tabs.map((tab) => {
              const active = activeTab === tab.id;

              return (
                <button
                  key={tab.id}
                  type="button"
                  aria-current={active ? "page" : undefined}
                  onClick={() => setSearchParams({ tab: tab.id })}
                  className={`
                    shrink-0 whitespace-nowrap border-b-2 px-3 py-3
                    text-left text-sm transition-colors
                    lg:block lg:w-full lg:border-b lg:px-0
                    ${
                      active
                        ? "border-[#b99a68] font-semibold text-[#193d31]"
                        : "border-transparent text-[#77766d] hover:text-[#193d31] lg:border-[#e8e3d9]"
                    }
                  `}
                >
                  {tab.label}
                </button>
              );
            })}

            <button
              type="button"
              onClick={() => setIsConfirmingLogout(true)}
              className="shrink-0 whitespace-nowrap border-b-2 border-transparent px-3 py-3 text-left text-sm text-[#77766d] hover:text-[#a34c42] lg:block lg:w-full lg:border-b lg:border-[#e8e3d9] lg:px-0"
            >
              Sign out
            </button>
          </nav>
        </aside>

        <div className="min-w-0">
          {activeTab === "profile" && (
            <ProfilePanel
              user={currentUser}
              onProfileUpdated={setUpdatedUser}
            />
          )}

          {activeTab === "pets" && (
            <PetsPanel pets={pets} onAdd={addPet} onRemove={removePet} />
          )}

          {activeTab === "orders" && (
            <section>
              <h1 className="mb-6 font-display text-4xl font-medium text-[#193d31] md:text-5xl">
                Your orders.
              </h1>
              <OrdersPanel />
            </section>
          )}

          {activeTab === "addresses" && <AddressesPanel />}
        </div>
      </div>

      {isConfirmingLogout && (
        <ConfirmDialog
          title="Sign out"
          message="Are you sure you want to sign out of your account?"
          confirmLabel="Sign out"
          cancelLabel="Cancel"
          onConfirm={handleConfirmLogout}
          onCancel={() => setIsConfirmingLogout(false)}
        />
      )}
    </main>
  );
}

export default AccountPage;
