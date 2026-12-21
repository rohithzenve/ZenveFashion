import { useState } from "react";
import useAddresses from "../../hooks/useAddresses";
import AddressCard from "../address/AddressCard";
import AddressForm from "../address/AddressForm";
import { outlineDarkButton } from "../../utils/uiStyles";

function AddressesPanel() {
  const {
    addresses,
    selectedAddress,
    addAddress,
    updateAddress,
    deleteAddress,
    selectAddress,
    isLoading,
    error,
    clearError,
  } = useAddresses();
  // null = list only, 'new' = add form, otherwise the id being edited
  const [editing, setEditing] = useState(null);
  const editTarget = addresses.find((a) => a.id === editing);

  const finish = (save) => (values) => {
    save(values);
    setEditing(null);
  };

  return (
    <section>
      <h1 className="font-display text-5xl font-medium text-forest-900 md:text-[64px]">
        Addresses
      </h1>

      {error && (
        <p
          role="alert"
          className="mt-4 flex max-w-3xl justify-between gap-4 border border-red-300 bg-red-50 p-3 text-sm text-red-700"
        >
          {error}
          <button type="button" onClick={clearError} className="underline">
            Dismiss
          </button>
        </p>
      )}
      {isLoading && <p className="mt-4 text-muted">Loading your addresses</p>}

      {!isLoading && addresses.length === 0 && editing !== "new" && (
        <p className="mt-4 text-muted">
          No saved addresses yet. Add one to check out faster.
        </p>
      )}

      <ul className="mt-8 grid max-w-3xl gap-4">
        {addresses.map((a) => (
          <AddressCard
            key={a.id}
            address={a}
            isSelected={selectedAddress?.id === a.id}
            onSelect={() => selectAddress(a.id)}
            onEdit={() => setEditing(a.id)}
            onDelete={() => deleteAddress(a.id)}
          />
        ))}
      </ul>

      <div className="mt-8 max-w-3xl">
        {editing === "new" && (
          <div className="border border-line bg-ivory p-6">
            <h2 className="mb-4 font-display text-3xl text-forest-900">
              Add an address
            </h2>
            <AddressForm
              submitLabel="Save address"
              onSubmit={finish(addAddress)}
              onCancel={() => setEditing(null)}
            />
          </div>
        )}
        {editTarget && (
          <div className="border border-line bg-ivory p-6">
            <h2 className="mb-4 font-display text-3xl text-forest-900">
              Edit address
            </h2>
            <AddressForm
              initialValues={editTarget}
              submitLabel="Save changes"
              onSubmit={finish((v) => updateAddress(editTarget.id, v))}
              onCancel={() => setEditing(null)}
            />
          </div>
        )}
        {!editing && (
          <button
            type="button"
            onClick={() => setEditing("new")}
            className={outlineDarkButton}
          >
            Add an address
          </button>
        )}
      </div>
    </section>
  );
}

export default AddressesPanel;
