import { orderData } from "../../../data/OrderData";

// Temporary local-data service.
// Replace with API calls when the Orders backend is available.
const OrderService = {
  async getOrders() {
    return {
      success: true,
      data: orderData.map((order) => ({ ...order })),
    };
  },

  async createOrder(orderPayload) {
    const nextSrNo =
      orderData.reduce(
        (maximum, order) =>
          Math.max(maximum, Number(order.srNo) || 0),
        0
      ) + 1;

    const newOrder = {
      ...orderPayload,
      srNo: String(nextSrNo),
    };

    orderData.push(newOrder);

    return {
      success: true,
      data: { ...newOrder },
      message: "Order created successfully.",
    };
  },

  async updateOrder(orderPayload) {
    const orderIndex = orderData.findIndex(
      (order) => String(order.srNo) === String(orderPayload.srNo)
    );

    if (orderIndex === -1) {
      return {
        success: false,
        data: null,
        message: "Order not found. It may have been removed.",
      };
    }

    const updatedOrder = {
      ...orderData[orderIndex],
      ...orderPayload,
      srNo: String(orderData[orderIndex].srNo),
      prescription: {
        ...orderData[orderIndex].prescription,
        ...(orderPayload.prescription || {}),
        rightEye: {
          ...orderData[orderIndex].prescription?.rightEye,
          ...orderPayload.prescription?.rightEye,
        },
        leftEye: {
          ...orderData[orderIndex].prescription?.leftEye,
          ...orderPayload.prescription?.leftEye,
        },
      },
    };

    orderData[orderIndex] = updatedOrder;

    return {
      success: true,
      data: { ...updatedOrder },
      message: "Order updated successfully.",
    };
  },
};

export default OrderService;