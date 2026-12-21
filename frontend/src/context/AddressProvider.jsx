import { useEffect, useRef, useState } from "react";
import { AddressContext } from "./addressContext";
import useAuth from "../hooks/useAuth";
import * as addressApi from "../api/addressApi";
import { getApiError } from "../api/httpClient";
import { API_CONFIG } from "../config/api";

const selectedAddressKey = "selectedAddressId";
const isTemp = (id) => String(id).startsWith("tmp-");

const readSelected = () => {
  try {
    return JSON.parse(localStorage.getItem(selectedAddressKey));
  } catch {
    return null;
  }
};

function AddressProvider({ children }) {
  const { user, isAuthenticated } = useAuth();
  const userId = user?.userId ?? user?.id;
  const canSync = isAuthenticated && !API_CONFIG.USE_MOCK;

  const [stored, setAddresses] = useState([]);
  const [selectedId, setSelectedId] = useState(readSelected);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const loadedFor = useRef(null);

  const addresses = isAuthenticated ? stored : [];

  useEffect(() => {
    try {
      localStorage.setItem(selectedAddressKey, JSON.stringify(selectedId));
    } catch {
      /* ignore */
    }
  }, [selectedId]);

  useEffect(() => {
    if (!canSync || loadedFor.current === userId) return;
    loadedFor.current = userId;
    addressApi
      .getAddresses()
      .then(setAddresses)
      .catch((err) =>
        setError(getApiError(err, "Could not load your addresses.")),
      )
      .finally(() => setLoading(false));
  }, [canSync, userId]);

  const selectedAddress =
    addresses.find((a) => a.id === selectedId) ||
    addresses.find((a) => a.isDefault) ||
    addresses[0] ||
    null;

  const fail = (err, fallback) => setError(getApiError(err, fallback));

  const addAddress = (values) => {
    const tempId = `tmp-${Date.now()}`;
    const isFirst = addresses.length === 0;
    setAddresses((prev) => [
      ...prev,
      { ...values, id: tempId, isDefault: isFirst },
    ]);
    setSelectedId(tempId);
    if (!canSync) return undefined;

    return addressApi
      .createAddress({ ...values, isDefault: isFirst })
      .then((saved) => {
        setAddresses((prev) => prev.map((a) => (a.id === tempId ? saved : a)));
        setSelectedId((cur) => (cur === tempId ? saved.id : cur));
      })
      .catch((err) => {
        setAddresses((prev) => prev.filter((a) => a.id !== tempId));
        fail(err, "Could not save the address.");
      });
  };

  const updateAddress = (id, values) => {
    const before = addresses;
    const merged = { ...before.find((a) => a.id === id), ...values };
    setAddresses((prev) => prev.map((a) => (a.id === id ? merged : a)));
    if (!canSync || isTemp(id)) return undefined;

    return addressApi
      .updateAddress(id, merged)
      .then((saved) =>
        setAddresses((prev) => prev.map((a) => (a.id === id ? saved : a))),
      )
      .catch((err) => {
        setAddresses(before);
        fail(err, "Could not update the address.");
      });
  };

  const deleteAddress = (id) => {
    const before = addresses;
    setAddresses((prev) => prev.filter((a) => a.id !== id));
    if (!canSync || isTemp(id)) return undefined;

    return addressApi.deleteAddress(id).catch((err) => {
      setAddresses(before);
      fail(err, "Could not delete the address.");
    });
  };

  const selectAddress = (id) => {
    setSelectedId(id);
    if (!canSync || isTemp(id)) return;
    addressApi
      .setDefaultAddress(id)
      .then(() =>
        setAddresses((prev) =>
          prev.map((a) => ({ ...a, isDefault: a.id === id })),
        ),
      )
      .catch(() => {});
  };

  const value = {
    addresses,
    selectedAddress,
    addAddress,
    updateAddress,
    deleteAddress,
    selectAddress,
    isLoading: canSync && loading,
    error,
    clearError: () => setError(""),
  };

  return (
    <AddressContext.Provider value={value}>{children}</AddressContext.Provider>
  );
}

export default AddressProvider;
