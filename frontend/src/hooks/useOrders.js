import { useCallback, useEffect, useState } from "react";
import { fetchOrders } from "../api/orderApi";
import useAuth from "./useAuth";
function useOrders() {
  const { user } = useAuth();
  const [orders, setOrders] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState("");
  const [reloadKey, setReloadKey] = useState(0);
  useEffect(() => {
    let active = true;
    if (!user?.email) {
      setOrders([]);
      setIsLoading(false);
      return () => {
        active = false;
      };
    }
    setIsLoading(true);
    fetchOrders(user.email)
      .then((data) => {
        if (active) {
          setOrders(data || []);
          setErrorMessage("");
        }
      })
      .catch((error) => {
        if (active) setErrorMessage(error.message || "Unable to load orders.");
      })
      .finally(() => {
        if (active) setIsLoading(false);
      });
    return () => {
      active = false;
    };
  }, [user?.email, reloadKey]);
  const reload = useCallback(() => setReloadKey((value) => value + 1), []);
  return { orders, isLoading, errorMessage, reload };
}
export default useOrders;
