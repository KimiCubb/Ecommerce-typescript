import React from "react";
import { useAppSelector, useAppDispatch } from "../hooks/redux";
import { removeFromCart, updateQuantity, clearCart } from "../store/cartSlice";
import { useToast } from "../hooks/useToast";
import ProductImage from "./ProductImage";

interface ShoppingCartProps {
  onContinueShopping?: () => void;
  onCheckout?: () => void;
}

const ShoppingCart: React.FC<ShoppingCartProps> = ({
  onContinueShopping,
  onCheckout,
}) => {
  const dispatch = useAppDispatch();
  const { addToast } = useToast();
  const { items, total } = useAppSelector((state) => state.cart);

  const handleQuantityChange = (id: number, newQuantity: number) => {
    if (newQuantity < 1) {
      const item = items.find((item) => item.id === id);
      dispatch(removeFromCart(id));
      if (item) {
        addToast(`Removed "${item.title}" from cart`, "info", 2000);
      }
    } else {
      dispatch(updateQuantity({ id, quantity: newQuantity }));
    }
  };

  const handleRemoveItem = (id: number) => {
    const item = items.find((item) => item.id === id);
    dispatch(removeFromCart(id));
    if (item) {
      addToast(`Removed "${item.title}" from cart`, "info", 2000);
    }
  };

  const handleClearCart = () => {
    if (confirm("Are you sure you want to clear your entire cart?")) {
      dispatch(clearCart());
      addToast("Cart cleared successfully", "info", 2000);
    }
  };

  if (items.length === 0) {
    return (
      <div className="modal-body">
        <div className="text-center py-5">
          <div className="display-1 text-muted mb-4">🛒</div>
          <h2 className="h4 text-muted mb-3">Your cart is empty</h2>
          <p className="text-muted mb-4">Add some products to get started!</p>
          <button
            className="btn btn-brand-primary"
            onClick={onContinueShopping}
          >
            Continue Shopping
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="modal-body">
      <div className="d-flex flex-column flex-sm-row align-items-center justify-content-between mb-4">
        <div className="fs-5 text-muted mb-3 mb-sm-0">
          {items.length} {items.length === 1 ? "item" : "items"} in cart
        </div>
        <button
          onClick={handleClearCart}
          className="btn btn-outline-danger btn-sm"
        >
          Clear Cart
        </button>
      </div>

      <div className="bg-white border rounded-3 overflow-hidden">
        {items.map((item) => (
          <div
            key={item.id}
            className="border-bottom"
            style={{ borderColor: "var(--bs-border-color-translucent)" }}
          >
            <div className="p-4">
              <div className="row g-3">
                {/* Product Image */}
                <div className="col-auto">
                  <div
                    className="bg-light rounded-3 d-flex align-items-center justify-content-center p-2"
                    style={{ width: "96px", height: "96px" }}
                  >
                    <ProductImage
                      src={item.image}
                      alt={item.title}
                      category={item.category}
                      className="img-fluid"
                      width={96}
                      height={96}
                      style={{
                        maxWidth: "100%",
                        maxHeight: "100%",
                        objectFit: "contain",
                      }}
                    />
                  </div>
                </div>

                {/* Product Details */}
                <div className="col">
                  <div className="row g-3">
                    <div className="col-md-8">
                      <h5 className="fw-semibold text-dark mb-2">
                        {item.title}
                      </h5>
                      <p className="text-muted small text-capitalize mb-2">
                        {item.category}
                      </p>
                      <div className="fs-4 fw-bold text-primary">
                        ${item.price.toFixed(2)}
                      </div>
                    </div>

                    {/* Quantity Controls */}
                    <div className="col-md-4 text-md-end">
                      <div className="mb-3">
                        <small className="text-muted fw-medium me-2">
                          Quantity:
                        </small>
                        <div className="btn-group" role="group">
                          <button
                            onClick={() =>
                              handleQuantityChange(item.id, item.quantity - 1)
                            }
                            className="btn btn-outline-secondary btn-sm"
                            disabled={item.quantity <= 1}
                          >
                            −
                          </button>
                          <span className="btn btn-outline-secondary btn-sm disabled">
                            {item.quantity}
                          </span>
                          <button
                            onClick={() =>
                              handleQuantityChange(item.id, item.quantity + 1)
                            }
                            className="btn btn-outline-secondary btn-sm"
                          >
                            +
                          </button>
                        </div>
                      </div>

                      {/* Item Total & Remove */}
                      <div className="d-flex align-items-center justify-content-md-end gap-3">
                        <div className="fs-5 fw-bold text-dark">
                          ${(item.price * item.quantity).toFixed(2)}
                        </div>
                        <button
                          onClick={() => handleRemoveItem(item.id)}
                          className="btn btn-outline-danger btn-sm"
                          title="Remove item"
                        >
                          🗑️
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Cart Summary */}
      <div className="mt-4 bg-white border rounded-3 p-4">
        <div className="d-flex flex-column flex-sm-row justify-content-between align-items-center gap-3">
          <div>
            <h3 className="fs-2 fw-bold text-dark mb-1">
              Total: ${total.toFixed(2)}
            </h3>
            <p className="text-muted mb-0">
              {items.reduce((sum, item) => sum + item.quantity, 0)} items in
              cart
            </p>
          </div>
          <div className="d-flex flex-column flex-sm-row gap-2">
            <button onClick={onContinueShopping} className="btn btn-secondary">
              Continue Shopping
            </button>
            <button onClick={onCheckout} className="btn btn-primary px-4">
              Proceed to Checkout
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ShoppingCart;
