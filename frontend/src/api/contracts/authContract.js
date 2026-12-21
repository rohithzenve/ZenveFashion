export const AUTH_ENDPOINTS = {
  register: "/auth/register",
  login: "/auth/login",
  verifyLogin: "/auth/verify-login",
};

export const buildRegisterPayload = ({ fullName, phone, email }) => ({
  fullName: fullName.trim(),
  phone: phone.trim(),
  email: email.trim().toLowerCase(),
});

export const buildLoginPayload = ({ email }) => ({
  email: email.trim().toLowerCase(),
});

export const buildVerifyLoginPayload = ({ email, otp }) => ({
  email: email.trim().toLowerCase(),
  otp: otp.trim(),
});

export const sampleRegisterResponse = {
  token: "jwt-token-here",
  user: {
    id: 1,
    fullName: "Chandran",
    phone: "9876543220",
    email: "chandran@gmail.com",
    role: "user",
  },
};

export const sampleLoginResponse = {
  message: "OTP sent to registered email",
};

export const sampleVerifyLoginResponse = {
  token: "jwt-token-here",
  user: {
    id: 1,
    fullName: "Chandran",
    phone: "9876543220",
    email: "chandran@gmail.com",
    role: "user",
  },
};
