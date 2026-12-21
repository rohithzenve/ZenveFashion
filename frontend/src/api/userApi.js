import httpClient from "./httpClient";
import { API } from "../config/api";
export const getMyProfile = async () =>
  (await httpClient.get(API.users.me)).data;
export const updateMyProfile = async (payload) =>
  (await httpClient.put(API.users.me, payload)).data;
export const deactivateMyAccount = async () =>
  (await httpClient.patch(API.users.deactivate)).data;
