import { useEffect, useState } from "react";
import { Link, Navigate, useNavigate } from "react-router-dom";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Clock,
  Mail,
  ShieldCheck,
  X,
} from "lucide-react";
import { requestLoginOtp, verifyLoginOtp } from "../api/authApi";
import { brandName } from "../data/brandContent";
import useAuth from "../hooks/useAuth";
import { primaryButton } from "../utils/uiStyles";
import AuthField from "../components/auth/AuthField";
import AuthLayout from "../components/auth/AuthLayout";
import AuthMessage from "../components/auth/AuthMessage";
import OtpInput from "../components/auth/OtpInput";

const OTP_EXPIRY_SECONDS = 300;
const RESEND_COOLDOWN_SECONDS = 30;

const isValidEmail = (value) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim());

const maskEmail = (email) => {
  const parts = email.trim().split("@");
  if (parts.length !== 2) return email;

  const [name, domain] = parts;
  const visible = name.length <= 2 ? name.slice(0, 1) : name.slice(0, 2);
  return `${visible}*****@${domain}`;
};

const formatTimer = (totalSeconds) => {
  const minutes = String(Math.floor(totalSeconds / 60)).padStart(2, "0");
  const seconds = String(totalSeconds % 60).padStart(2, "0");
  return `${minutes}:${seconds}`;
};

const getExpirySeconds = (response) => {
  const seconds = Number(response?.expiresInSeconds);
  return seconds > 0 ? seconds : OTP_EXPIRY_SECONDS;
};

function LoginPage() {
  const navigate = useNavigate();
  const { isAuthenticated, setSession, logoutMessage, clearLogoutMessage } =
    useAuth();

  const [step, setStep] = useState("email");
  const [email, setEmail] = useState("");
  const [otp, setOtp] = useState("");
  const [secondsLeft, setSecondsLeft] = useState(OTP_EXPIRY_SECONDS);
  const [resendCooldown, setResendCooldown] = useState(RESEND_COOLDOWN_SECONDS);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [infoMessage, setInfoMessage] = useState("");
  const [demoOtp, setDemoOtp] = useState("");
  const [toastMessage, setToastMessage] = useState("");

  useEffect(() => {
    if (!logoutMessage) return;
    setToastMessage(logoutMessage);
    clearLogoutMessage();
  }, [logoutMessage, clearLogoutMessage]);

  useEffect(() => {
    if (!toastMessage) return;
    const timerId = setTimeout(() => {
      setToastMessage("");
    }, 3500);
    return () => clearTimeout(timerId);
  }, [toastMessage]);

  useEffect(() => {
    if (!logoutMessage) return;
    setToastMessage(logoutMessage);
    clearLogoutMessage();
  }, [logoutMessage, clearLogoutMessage]);

  useEffect(() => {
    if (!toastMessage) return;
    const timerId = setTimeout(() => {
      setToastMessage("");
    }, 3500);
    return () => clearTimeout(timerId);
  }, [toastMessage]);

  useEffect(() => {
    if (step !== "otp") return;

    const timerId = setInterval(() => {
      setSecondsLeft((previous) => (previous > 0 ? previous - 1 : 0));
      setResendCooldown((previous) => (previous > 0 ? previous - 1 : 0));
    }, 1000);

    return () => clearInterval(timerId);
  }, [step]);

  if (isAuthenticated) {
    return <Navigate to="/" replace />;
  }

  const startOtpTimers = (response) => {
    setDemoOtp(response?.devOtp || "");
    setSecondsLeft(getExpirySeconds(response));
    setResendCooldown(RESEND_COOLDOWN_SECONDS);
    setOtp("");
  };

  const handleSendOtp = async (event) => {
    event.preventDefault();
    setErrorMessage("");
    setInfoMessage("");

    if (!isValidEmail(email)) {
      setErrorMessage("Enter a valid registered email address.");
      return;
    }

    setIsSubmitting(true);

    try {
      const response = await requestLoginOtp({ email });
      startOtpTimers(response);
      setStep("otp");
    } catch (error) {
      setErrorMessage(error.message);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleResendOtp = async () => {
    if (resendCooldown > 0 || isSubmitting) return;

    setErrorMessage("");
    setInfoMessage("");
    setIsSubmitting(true);

    try {
      const response = await requestLoginOtp({ email });
      startOtpTimers(response);
      setInfoMessage("A new OTP has been sent to your email.");
    } catch (error) {
      setErrorMessage(error.message);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleVerifyOtp = async (event) => {
    event.preventDefault();
    setErrorMessage("");
    setInfoMessage("");

    if (secondsLeft === 0) {
      setErrorMessage("OTP expired. Please resend OTP.");
      return;
    }

    if (!/^\d{6}$/.test(otp)) {
      setErrorMessage("Enter the 6 digit OTP.");
      return;
    }

    setIsSubmitting(true);

    try {
      const data = await verifyLoginOtp({ email, otp });
      setSession(data, { email: email.trim().toLowerCase() });
      navigate("/", { replace: true });
    } catch (error) {
      setErrorMessage(error.message);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleChangeEmail = () => {
    setStep("email");
    setOtp("");
    setErrorMessage("");
    setInfoMessage("");
    setDemoOtp("");
  };

  return (
    <>
      {toastMessage && (
        <div
          role="status"
          className="fixed right-5 top-5 z-50 flex max-w-sm animate-fade-in items-start gap-3 rounded-sm border border-emerald-200 bg-white px-4 py-3.5 shadow-xl"
        >
          <CheckCircle2
            size={20}
            className="mt-0.5 shrink-0 text-emerald-700"
          />
          <div className="flex-1">
            <p className="text-sm font-semibold text-forest-900">
              {toastMessage}
            </p>
            <p className="text-xs text-muted">
              You have been signed out of your account.
            </p>
          </div>
          <button
            type="button"
            aria-label="Close message"
            onClick={() => setToastMessage("")}
            className="text-muted transition hover:text-forest-900"
          >
            <X size={16} />
          </button>
        </div>
      )}

      <AuthLayout>
        {step === "email" ? (
          <>
            <p className="text-xs uppercase tracking-[0.25em] text-gold-400">
              Welcome back
            </p>
            <h1 className="mt-2 font-display text-5xl font-medium leading-none text-forest-900">
              Sign in
            </h1>
            <p className="mb-8 mt-3 text-muted">
              Enter your registered email and we will send you a one-time
              passcode.
            </p>

            <form onSubmit={handleSendOtp} className="space-y-4">
              <AuthField
                id="login-email"
                label="Email address"
                icon={Mail}
                type="email"
                autoComplete="email"
                autoFocus
                placeholder="you@example.com"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
              />

              {errorMessage && <AuthMessage>{errorMessage}</AuthMessage>}

              <button
                type="submit"
                disabled={isSubmitting}
                className={`${primaryButton} w-full disabled:opacity-60`}
              >
                {isSubmitting ? "Sending OTP..." : "Send OTP"}
                {!isSubmitting && (
                  <ArrowRight size={16} className="ml-2 inline" />
                )}
              </button>
            </form>

            <p className="mt-8 border-t border-line pt-6 text-center text-sm text-muted">
              New to {brandName}?{" "}
              <Link
                to="/register"
                className="font-medium text-forest-900 underline"
              >
                Create an account
              </Link>
            </p>
          </>
        ) : (
          <>
            <button
              type="button"
              onClick={handleChangeEmail}
              className="mb-6 inline-flex items-center gap-1.5 text-sm text-muted transition hover:text-forest-900"
            >
              <ArrowLeft size={16} />
              Change email
            </button>

            <span className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-white text-gold-400 shadow-sm">
              <ShieldCheck size={24} />
            </span>
            <h1 className="mt-4 font-display text-5xl font-medium leading-none text-forest-900">
              Verify OTP
            </h1>
            <p className="mb-8 mt-3 text-muted">
              We sent a 6-digit code to{" "}
              <span className="font-semibold text-forest-900">
                {maskEmail(email)}
              </span>
            </p>

            {demoOtp && (
              <div className="mb-4">
                <AuthMessage type="info">
                  Mock test OTP:{" "}
                  <span className="font-semibold">{demoOtp}</span>
                </AuthMessage>
              </div>
            )}

            <form onSubmit={handleVerifyOtp} className="space-y-5">
              <OtpInput value={otp} onChange={setOtp} />

              <div className="flex items-center justify-between text-sm">
                <span
                  className={`inline-flex items-center gap-1.5 font-medium ${
                    secondsLeft === 0 ? "text-red-600" : "text-emerald-700"
                  }`}
                >
                  <Clock size={15} />
                  {secondsLeft === 0
                    ? "OTP expired"
                    : `Expires in ${formatTimer(secondsLeft)}`}
                </span>

                <button
                  type="button"
                  disabled={resendCooldown > 0 || isSubmitting}
                  onClick={handleResendOtp}
                  className="font-medium text-forest-900 underline disabled:text-muted disabled:no-underline"
                >
                  {resendCooldown > 0
                    ? `Resend in ${formatTimer(resendCooldown)}`
                    : "Resend OTP"}
                </button>
              </div>

              {infoMessage && (
                <AuthMessage type="success">{infoMessage}</AuthMessage>
              )}
              {errorMessage && <AuthMessage>{errorMessage}</AuthMessage>}

              <button
                type="submit"
                disabled={isSubmitting || secondsLeft === 0 || otp.length !== 6}
                className={`${primaryButton} w-full disabled:cursor-not-allowed disabled:opacity-50`}
              >
                {isSubmitting ? "Verifying..." : "Verify and sign in"}
              </button>
            </form>
          </>
        )}
      </AuthLayout>
    </>
  );
}

export default LoginPage;
