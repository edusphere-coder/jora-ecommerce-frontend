import CartItem from "../models/CartItem.js";
import Order from "../models/Order.js";

const toOrderResponse = (order) => ({
  id: order._id,
  orderNumber: order.orderNumber,
  status: order.status,
  paymentStatus: order.paymentStatus,
  totalAmount: order.totalAmount,
  createdAt: order.createdAt,
  expectedDeliveryDate: order.expectedDeliveryDate,
  shippingAddress: order.shippingAddress,
  items: order.items,
});

export const checkout = async (req, res, next) => {
  try {
    const { shippingAddress, paymentMethod } = req.body;

    if (!shippingAddress) {
      return res.status(400).json({ message: "Shipping address is required" });
    }

    const requiredAddressFields = [
      "fullName",
      "phone",
      "addressLine1",
      "city",
      "state",
      "pincode",
      "country",
    ];

    const missingField = requiredAddressFields.find((field) => !shippingAddress[field]);
    if (missingField) {
      return res.status(400).json({ message: `Shipping address field ${missingField} is required` });
    }

    const cartItems = await CartItem.find({ userId: req.user.id });
    if (!cartItems.length) {
      return res.status(400).json({ message: "Cart is empty" });
    }

    const subtotal = cartItems.reduce(
      (sum, item) => sum + item.unitPrice * item.quantity,
      0
    );
    const shippingCost = subtotal > 1000 ? 0 : 100;
    const taxAmount = subtotal * 0.18;
    const totalAmount = subtotal + shippingCost + taxAmount;

    const order = await Order.create({
      userId: req.user.id,
      orderNumber: `JORA-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
      status: "placed",
      paymentStatus: "paid",
      paymentMethod: paymentMethod || "card",
      subtotal,
      shippingCost,
      taxAmount,
      totalAmount,
      expectedDeliveryDate: new Date(Date.now() + 1000 * 60 * 60 * 24 * 5),
      shippingAddress,
      items: cartItems.map((item) => ({
        productId: item.productId,
        productName: item.productName,
        slug: item.slug,
        image: item.image,
        size: item.size,
        color: item.color,
        unitPrice: item.unitPrice,
        quantity: item.quantity,
      })),
    });

    await CartItem.deleteMany({ userId: req.user.id });

    return res.status(201).json({
      message: "Payment successful and order created",
      order: toOrderResponse(order),
    });
  } catch (error) {
    return next(error);
  }
};

export const getOrders = async (req, res, next) => {
  try {
    const orders = await Order.find({ userId: req.user.id }).sort({ createdAt: -1 });
    return res.json({ orders: orders.map(toOrderResponse) });
  } catch (error) {
    return next(error);
  }
};

export const getOrderById = async (req, res, next) => {
  try {
    const order = await Order.findOne({ _id: req.params.id, userId: req.user.id });

    if (!order) {
      return res.status(404).json({ message: "Order not found" });
    }

    return res.json({ order: toOrderResponse(order) });
  } catch (error) {
    return next(error);
  }
};

export const cancelOrder = async (req, res, next) => {
  try {
    const order = await Order.findOne({ _id: req.params.id, userId: req.user.id });

    if (!order) {
      return res.status(404).json({ message: "Order not found" });
    }

    order.status = "cancelled";
    await order.save();

    return res.json({ message: "Order cancelled", order: toOrderResponse(order) });
  } catch (error) {
    return next(error);
  }
};
