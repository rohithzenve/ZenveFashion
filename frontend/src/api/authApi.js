import httpClient, { getApiError } from "./httpClient";
import { API, API_CONFIG } from "../config/api";

const normaliseUser = (user = {}, fallback = {}) => ({
  id: user.userId ?? user.id ?? fallback.id ?? null,
  userId: user.userId ?? user.id ?? fallback.userId ?? null,
  fullName: user.fullName ?? fallback.fullName ?? "",
  email: user.email ?? fallback.email ?? "",
  phone: user.phone ?? fallback.phone ?? "",
  profileImage: user.profileImage ?? "",
  role: user.role ?? fallback.role ?? "USER",
});

async function attachProfile(authData, fallback = {}) {
  if (!authData?.accessToken)
    throw new Error("Authentication response did not contain an access token.");
  let user = fallback;
  try {
    const response = await httpClient.get(API.users.me, {
      headers: { Authorization: `Bearer ${authData.accessToken}` },
    });
    user = response.data;
  } catch {
    setTimeout(() => {
      console.warn(
        "Failed to fetch user profile after login. Using fallback values.",
      );
    }, 0);
  }
  return {
    ...authData,
    token: authData.accessToken,
    user: normaliseUser(user, fallback),
  };
}

export const registerUser = async ({
  fullName,
  phone,
  email,
  profileImage,
}) => {
  if (API_CONFIG.USE_MOCK)
    throw new Error(
      "Mock authentication is disabled for this backend integration.",
    );
  try {
    const { data } = await httpClient.post(
      API.auth.register,
      {
        fullName: fullName.trim(),
        phone: phone.trim(),
        email: email.trim().toLowerCase(),
        ...(profileImage ? { profileImage } : {}),
      },
      { skipAuth: true },
    );
    return attachProfile(data, {
      fullName: fullName.trim(),
      phone: phone.trim(),
      email: email.trim().toLowerCase(),
    });
  } catch (error) {
    throw new Error(getApiError(error, "Registration failed."));
  }
};

export const requestLoginOtp = async ({ email }) => {
  try {
    const { data } = await httpClient.post(
      API.auth.login,
      { email: email.trim().toLowerCase() },
      { skipAuth: true },
    );
    return {
      message:
        typeof data === "string"
          ? data
          : data?.message || "OTP sent successfully",
    };
  } catch (error) {
    throw new Error(getApiError(error, "Unable to send login OTP."));
  }
};

export const verifyLoginOtp = async ({ email, otp }) => {
  try {
    const { data } = await httpClient.post(
      API.auth.verifyLogin,
      { email: email.trim().toLowerCase(), otp: otp.trim() },
      { skipAuth: true },
    );
    return attachProfile(data, { email: email.trim().toLowerCase() });
  } catch (error) {
    throw new Error(getApiError(error, "Invalid or expired OTP."));
  }
};

export const refreshAuthToken = async (refreshToken) => {
  const { data } = await httpClient.post(
    API.auth.refresh,
    { refreshToken },
    { skipAuth: true },
  );
  return data;
};

export const logoutUser = async () => {
  try {
    await httpClient.post(API.auth.logout);
  } catch {
    setTimeout(() => {
      console.warn("Failed to logout user on the server.");
    }, 0);
  }
};
