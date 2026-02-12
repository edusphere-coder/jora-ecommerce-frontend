import CartItem from "../models/CartItem.js";

const toCartResponse = (item) => ({
  id: item._id,
  productId: item.productId,
  productName: item.productName,
  slug: item.slug,
  image: item.image,
  size: item.size,
  color: item.color,
  unitPrice: item.unitPrice,
  quantity: item.quantity,
});

export const getCart = async (req, res, next) => {
  try {
    const items = await CartItem.find({ userId: req.user.id }).sort({ createdAt: -1 });
    return res.json({ items: items.map(toCartResponse) });
  } catch (error) {
    return next(error);
  }
};

export const addToCart = async (req, res, next) => {
  try {
    const { productId, productName, slug, image, size, color, unitPrice, quantity } = req.body;

    if (!productId || !productName || !slug || !size || !color || !unitPrice) {
      return res.status(400).json({ message: "Missing required cart item fields" });
    }

    const qty = Math.max(1, Number(quantity || 1));

    const existing = await CartItem.findOne({
      userId: req.user.id,
      productId,
      size,
      color,
    });

    if (existing) {
      existing.quantity += qty;
      await existing.save();
      return res.status(200).json({ item: toCartResponse(existing) });
    }

    const created = await CartItem.create({
      userId: req.user.id,
      productId,
      productName,
      slug,
      image,
      size,
      color,
      unitPrice: Number(unitPrice),
      quantity: qty,
    });

    return res.status(201).json({ item: toCartResponse(created) });
  } catch (error) {
    return next(error);
  }
};

export const updateCartItem = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { quantity } = req.body;

    if (!quantity || Number(quantity) < 1) {
      return res.status(400).json({ message: "Quantity must be at least 1" });
    }

    const item = await CartItem.findOneAndUpdate(
      { _id: id, userId: req.user.id },
      { quantity: Number(quantity) },
      { new: true }
    );

    if (!item) {
      return res.status(404).json({ message: "Cart item not found" });
    }

    return res.json({ item: toCartResponse(item) });
  } catch (error) {
    return next(error);
  }
};

export const removeCartItem = async (req, res, next) => {
  try {
    const { id } = req.params;
    const removed = await CartItem.findOneAndDelete({ _id: id, userId: req.user.id });

    if (!removed) {
      return res.status(404).json({ message: "Cart item not found" });
    }

    return res.json({ message: "Item removed from cart" });
  } catch (error) {
    return next(error);
  }
};

export const clearCart = async (req, res, next) => {
  try {
    await CartItem.deleteMany({ userId: req.user.id });
    return res.json({ message: "Cart cleared" });
  } catch (error) {
    return next(error);
  }
};
