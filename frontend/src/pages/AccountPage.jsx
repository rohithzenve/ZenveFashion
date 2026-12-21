import { Navigate, useNavigate, useSearchParams } from "react-router-dom";
import useAuth from "../hooks/useAuth";
import usePets from "../hooks/usePets";
import PetsPanel from "../components/account/PetsPanel";
import OrdersPanel from "../components/account/OrdersPanel";
import AddressesPanel from "../components/account/AddressesPanel";

const tabs = [
  { id: "pets", label: "My pets" },
  { id: "orders", label: "Orders" },
  { id: "addresses", label: "Addresses" },
];

function AccountPage() {
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();
  const { user, isAuthenticated, logout } = useAuth();
  const { pets, addPet, removePet } = usePets(user?.userId ?? user?.id);

  if (!isAuthenticated) return <Navigate to="/login" replace />;

  const requested = searchParams.get("tab");
  const tab = tabs.some((t) => t.id === requested) ? requested : "pets";

  const handleLogout = () => {
    logout();
    navigate("/login", { replace: true });
  };

  const rowClass = (active) =>
    `block w-full whitespace-nowrap border-b py-3.5 text-left text-[17px] transition ${
      active
        ? "border-gold-400 font-semibold text-forest-950"
        : "border-line text-muted hover:text-forest-900"
    }`;

  return (
    <main className="mx-auto grid max-w-[1280px] gap-8 px-4 py-12 md:px-14 md:py-16 lg:grid-cols-[300px_1fr] lg:gap-20">
      <aside>
        <h2 className="font-display text-[34px] leading-tight text-forest-900">
          {user.fullName || "My account"}
        </h2>
        <p className="mb-6 mt-1 text-sm text-muted">
          {user.email} · verified{user.phone ? ` · ${user.phone}` : ""}
        </p>

        <nav
          aria-label="Account"
          className="flex gap-6 overflow-x-auto lg:block"
        >
          {tabs.map((t) => (
            <button
              key={t.id}
              type="button"
              aria-current={tab === t.id ? "page" : undefined}
              onClick={() => setSearchParams({ tab: t.id })}
              className={rowClass(tab === t.id)}
            >
              {t.label}
            </button>
          ))}
          <button
            type="button"
            onClick={handleLogout}
            className={rowClass(false)}
          >
            Sign out
          </button>
        </nav>
      </aside>

      <div className="min-w-0">
        {tab === "pets" && (
          <PetsPanel pets={pets} onAdd={addPet} onRemove={removePet} />
        )}
        {tab === "orders" && (
          <section>
            <h1 className="mb-6 font-display text-5xl font-medium text-forest-900 md:text-[64px]">
              Orders
            </h1>
            <OrdersPanel />
          </section>
        )}
        {tab === "addresses" && <AddressesPanel />}
      </div>
    </main>
  );
}

export default AccountPage;
