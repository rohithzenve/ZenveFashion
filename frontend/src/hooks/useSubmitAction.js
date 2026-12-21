import { useState } from "react";

function useSubmitAction(onSuccess) {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const submit = async (action) => {
    setIsSubmitting(true);
    setErrorMessage("");

    try {
      await action();
      onSuccess();
    } catch (error) {
      const message = error.response?.data?.message;
      const fallback = error.isAxiosError
        ? "Something went wrong. Please try again."
        : error.message;

      setErrorMessage(message || fallback);
      setIsSubmitting(false);
    }
  };

  return { submit, isSubmitting, errorMessage };
}

export default useSubmitAction;
