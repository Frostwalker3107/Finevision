
import { useCallback, useEffect, useState } from "react";
import OrderService from "../service/OrderService";

const useOrder = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchOrders = useCallback(async () => {
    try {
      setLoading(true);
      setError("");

      const response = await OrderService.getOrders();

      if (!response?.success) {
        throw new Error(response?.message || "Unable to fetch orders.");
      }

      setOrders(response.data ?? []);
      return response;
    } catch (err) {
      setError(err?.message || "Unable to fetch orders.");
      setOrders([]);

      return {
        success: false,
        message: err?.message,
      };
    } finally {
      setLoading(false);
    }
  }, []);

  const createOrder = useCallback(async (orderPayload) => {
    const response = await OrderService.createOrder(orderPayload);

    if (!response?.success) {
      throw new Error(response?.message || "Unable to create order.");
    }

    setOrders((previousOrders) => [
      ...previousOrders,
      response.data,
    ]);

    return response.data;
  }, []);

  useEffect(() => {
    fetchOrders();
  }, [fetchOrders]);

  return {
    orders,
    loading,
    error,
    fetchOrders,
    createOrder,
  };
};

export default useOrder;
