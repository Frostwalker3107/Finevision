import { orderData } from "../../../data/OrderData";

// Temporary local-data service. Replace this implementation with API calls
// when the Orders backend is available.
const OrderService = {
  async getOrders() {
    return {
      success: true,
      data: Array.isArray(orderData) ? orderData : [],
    };
  },
};

export default OrderService;
