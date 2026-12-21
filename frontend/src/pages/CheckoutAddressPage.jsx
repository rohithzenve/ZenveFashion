import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Plus } from "lucide-react";
import useAddresses from "../hooks/useAddresses";
import useCart from "../hooks/useCart";
import { outlineDarkButton, primaryButton } from "../utils/uiStyles";
import AddressCard from "../components/address/AddressCard";
import AddressForm from "../components/address/AddressForm";
import EmptyCart from "../components/cart/EmptyCart";
import OrderSummary from "../components/cart/OrderSummary";
import CheckoutSteps from "../components/checkout/CheckoutSteps";

function CheckoutAddressPage() {
  const navigate = useNavigate();
  const { items, summary } = useCart();
  const {
    addresses,
    selectedAddress,
    addAddress,
    updateAddress,
    deleteAddress,
    selectAddress,
    error: addressError,
  } = useAddresses();
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingAddress, setEditingAddress] = useState(null);

  const showForm = isFormOpen || addresses.length === 0;

  const openNewForm = () => {
    setEditingAddress(null);
    setIsFormOpen(true);
  };

  const openEditForm = (address) => {
    setEditingAddress(address);
    setIsFormOpen(true);
  };

  const closeForm = () => {
    setEditingAddress(null);
    setIsFormOpen(false);
  };

  const handleFormSubmit = (values) => {
    if (editingAddress) {
      updateAddress(editingAddress.id, values);
    } else {
      addAddress(values);
    }
    closeForm();
  };

  if (items.length === 0) {
    return (
      <main className="mx-auto max-w-[1280px] px-4 py-10 md:px-14 md:py-14">
        <EmptyCart />
      </main>
    );
  }

  return (
    <main className="mx-auto max-w-[1280px] px-4 py-10 md:px-14 md:py-14">
      <CheckoutSteps currentStep={1} />

      <div className="grid gap-10 lg:grid-cols-[1fr_380px]">
        <section>
          <h1 className="font-display text-4xl font-medium leading-[1.05] text-forest-900 md:text-[46px]">
            Delivery address
          </h1>
          <p className="mb-6 mt-1.5 text-muted">
            Choose where we should deliver your order.
          </p>

          {addressError && (
            <p
              role="alert"
              className="mb-3 border border-red-300 bg-red-50 p-3 text-sm text-red-700"
            >
              {addressError}
            </p>
          )}
          {addresses.length > 0 && (
            <ul className="space-y-3">
              {addresses.map((address) => (
                <AddressCard
                  key={address.id}
                  address={address}
                  isSelected={selectedAddress?.id === address.id}
                  onSelect={() => selectAddress(address.id)}
                  onEdit={() => openEditForm(address)}
                  onDelete={() => deleteAddress(address.id)}
                />
              ))}
            </ul>
          )}

          {showForm ? (
            <div className="mt-6 border border-line p-5">
              <h2 className="mb-4 font-display text-2xl font-semibold text-forest-900">
                {editingAddress ? "Edit address" : "Add new address"}
              </h2>
              <AddressForm
                key={editingAddress ? editingAddress.id : "new-address"}
                initialValues={editingAddress}
                submitLabel={editingAddress ? "Update address" : "Save address"}
                onSubmit={handleFormSubmit}
                onCancel={closeForm}
              />
            </div>
          ) : (
            <button
              type="button"
              onClick={openNewForm}
              className={`${outlineDarkButton} mt-6 w-full sm:w-auto`}
            >
              <Plus size={16} className="mr-2 inline" />
              Add new address
            </button>
          )}

          <div className="mt-10 grid gap-3 border-t border-line pt-6 sm:grid-cols-2">
            <Link to="/bag" className={outlineDarkButton}>
              Back to bag
            </Link>
            <button
              type="button"
              disabled={!selectedAddress}
              onClick={() => navigate("/checkout/payment")}
              className={`${primaryButton} disabled:cursor-not-allowed disabled:opacity-50`}
            >
              Continue to payment
            </button>
          </div>
        </section>

        <OrderSummary items={items} summary={summary} />
      </div>
    </main>
  );
}

export default CheckoutAddressPage;
