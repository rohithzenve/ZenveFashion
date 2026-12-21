import httpClient from "./httpClient";
import { API } from "../config/api";
const toUi = (a) => ({
  ...a,
  id: a.addressId ?? a.id,
  addressLine: [a.addressLine1, a.addressLine2].filter(Boolean).join(", "),
  type: String(a.addressType || a.type || "HOME").toLowerCase(),
});
const toDto = (a) => ({
  fullName: a.fullName,
  phone: a.phone,
  addressLine1: a.addressLine1 ?? a.addressLine ?? "",
  addressLine2: a.addressLine2 ?? "",
  pincode: a.pincode,
  city: a.city,
  state: a.state,
  addressType: String(a.addressType ?? a.type ?? "HOME").toUpperCase(),
  isDefault: Boolean(a.isDefault),
});
export const getAddresses = async () =>
  ((await httpClient.get(API.addresses.list)).data || []).map(toUi);
export const createAddress = async (payload) =>
  toUi((await httpClient.post(API.addresses.create, toDto(payload))).data);
export const updateAddress = async (id, payload) =>
  toUi((await httpClient.put(API.addresses.update(id), toDto(payload))).data);
export const deleteAddress = async (id) =>
  (await httpClient.delete(API.addresses.remove(id))).data;
export const setDefaultAddress = async (id) =>
  (await httpClient.patch(API.addresses.makeDefault(id))).data;
