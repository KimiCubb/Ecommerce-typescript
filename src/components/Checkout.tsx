import React, { useState } from "react";
import { useAppSelector, useAppDispatch } from "../hooks/redux";
import { clearCart } from "../store/cartSlice";
import { useToast } from "../hooks/useToast";
import ProductImage from "./ProductImage";

interface CheckoutFormData {
  firstName: string;
  lastName: string;
  email: string;
  address: string;
  city: string;
  zipCode: string;
}

interface CheckoutProps {
  onBack: () => void;
  onSuccess: () => void;
}

const Checkout: React.FC<CheckoutProps> = ({ onBack, onSuccess }) => {
  const dispatch = useAppDispatch();
  const { addToast } = useToast();
  const { items, total } = useAppSelector((state) => state.cart);

  const [formData, setFormData] = useState<CheckoutFormData>({
    firstName: "",
    lastName: "",
    email: "",
    address: "",
    city: "",
    zipCode: "",
  });

  const [isProcessing, setIsProcessing] = useState(false);
  const [errors, setErrors] = useState<Partial<CheckoutFormData>>({});

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    if (errors[name as keyof CheckoutFormData]) {
      setErrors((prev) => ({
        ...prev,
        [name]: undefined,
      }));
    }
  };

  const validateForm = (): boolean => {
    const newErrors: Partial<CheckoutFormData> = {};

    if (!formData.firstName.trim())
      newErrors.firstName = "First name is required";
    if (!formData.lastName.trim()) newErrors.lastName = "Last name is required";
    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = "Email is invalid";
    }
    if (!formData.address.trim()) newErrors.address = "Address is required";
    if (!formData.city.trim()) newErrors.city = "City is required";
    if (!formData.zipCode.trim()) newErrors.zipCode = "ZIP code is required";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateForm()) return;

    setIsProcessing(true);
    addToast("Processing your order...", "info", 3000);

    // Simulate API call delay
    setTimeout(() => {
      // Clear the cart from Redux and sessionStorage
      dispatch(clearCart());

      setIsProcessing(false);
      addToast("Order placed successfully! 🎉", "success", 4000);
      onSuccess();
    }, 2000);
  };

  const itemCount = items.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div className="modal-body">
      <div className="row g-4">
        {/* Checkout Form */}
        <div className="col-lg-7">
          <div className="bg-white border rounded-3 p-4">
            <h2 className="fs-3 fw-bold text-dark mb-4">
              Checkout Information
            </h2>

            <form onSubmit={handleSubmit}>
              {/* Name Fields */}
              <div className="row g-3 mb-3">
                <div className="col-sm-6">
                  <label htmlFor="firstName" className="form-label fw-medium">
                    First Name *
                  </label>
                  <input
                    type="text"
                    id="firstName"
                    name="firstName"
                    value={formData.firstName}
                    onChange={handleInputChange}
                    className={`form-control ${
                      errors.firstName ? "is-invalid" : ""
                    }`}
                    placeholder="Enter your first name"
                  />
                  {errors.firstName && (
                    <div className="invalid-feedback">{errors.firstName}</div>
                  )}
                </div>

                <div className="col-sm-6">
                  <label htmlFor="lastName" className="form-label fw-medium">
                    Last Name *
                  </label>
                  <input
                    type="text"
                    id="lastName"
                    name="lastName"
                    value={formData.lastName}
                    onChange={handleInputChange}
                    className={`form-control ${
                      errors.lastName ? "is-invalid" : ""
                    }`}
                    placeholder="Enter your last name"
                  />
                  {errors.lastName && (
                    <div className="invalid-feedback">{errors.lastName}</div>
                  )}
                </div>
              </div>

              {/* Email */}
              <div className="mb-3">
                <label htmlFor="email" className="form-label fw-medium">
                  Email *
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  className={`form-control ${errors.email ? "is-invalid" : ""}`}
                  placeholder="Enter your email address"
                />
                {errors.email && (
                  <div className="invalid-feedback">{errors.email}</div>
                )}
              </div>

              {/* Address */}
              <div className="mb-3">
                <label htmlFor="address" className="form-label fw-medium">
                  Street Address *
                </label>
                <input
                  type="text"
                  id="address"
                  name="address"
                  value={formData.address}
                  onChange={handleInputChange}
                  className={`form-control ${
                    errors.address ? "is-invalid" : ""
                  }`}
                  placeholder="Enter your street address"
                />
                {errors.address && (
                  <div className="invalid-feedback">{errors.address}</div>
                )}
              </div>

              {/* City and ZIP */}
              <div className="row g-3 mb-4">
                <div className="col-sm-6">
                  <label htmlFor="city" className="form-label fw-medium">
                    City *
                  </label>
                  <input
                    type="text"
                    id="city"
                    name="city"
                    value={formData.city}
                    onChange={handleInputChange}
                    className={`form-control ${
                      errors.city ? "is-invalid" : ""
                    }`}
                    placeholder="Enter your city"
                  />
                  {errors.city && (
                    <div className="invalid-feedback">{errors.city}</div>
                  )}
                </div>

                <div className="col-sm-6">
                  <label htmlFor="zipCode" className="form-label fw-medium">
                    ZIP Code *
                  </label>
                  <input
                    type="text"
                    id="zipCode"
                    name="zipCode"
                    value={formData.zipCode}
                    onChange={handleInputChange}
                    className={`form-control ${
                      errors.zipCode ? "is-invalid" : ""
                    }`}
                    placeholder="Enter ZIP code"
                  />
                  {errors.zipCode && (
                    <div className="invalid-feedback">{errors.zipCode}</div>
                  )}
                </div>
              </div>

              {/* Action Buttons */}
              <div className="d-flex flex-column flex-sm-row gap-2">
                <button
                  type="button"
                  onClick={onBack}
                  className="btn btn-secondary flex-fill"
                  disabled={isProcessing}
                >
                  Back to Cart
                </button>
                <button
                  type="submit"
                  disabled={isProcessing}
                  className="btn btn-success flex-fill d-flex align-items-center justify-content-center gap-2"
                >
                  {isProcessing ? (
                    <>
                      <div
                        className="spinner-border spinner-border-sm"
                        role="status"
                      >
                        <span className="visually-hidden">Loading...</span>
                      </div>
                      Processing...
                    </>
                  ) : (
                    `Complete Purchase - $${total.toFixed(2)}`
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>

        {/* Order Summary */}
        <div className="col-lg-5">
          <div className="bg-white border rounded-3 p-4">
            <h2 className="fs-3 fw-bold text-dark mb-4">Order Summary</h2>

            <div className="mb-4">
              {items.map((item) => (
                <div
                  key={item.id}
                  className="d-flex align-items-center gap-3 py-2 border-bottom"
                >
                  <div
                    className="bg-light rounded d-flex align-items-center justify-content-center"
                    style={{ width: "48px", height: "48px" }}
                  >
                    <ProductImage
                      src={item.image}
                      alt={item.title}
                      category={item.category}
                      className="img-fluid"
                      width={48}
                      height={48}
                      style={{
                        maxWidth: "100%",
                        maxHeight: "100%",
                        objectFit: "contain",
                      }}
                    />
                  </div>
                  <div className="flex-fill">
                    <h6 className="small fw-medium text-dark text-truncate mb-1">
                      {item.title}
                    </h6>
                    <p className="text-muted small mb-0">
                      Qty: {item.quantity}
                    </p>
                  </div>
                  <div className="small fw-semibold text-dark">
                    ${(item.price * item.quantity).toFixed(2)}
                  </div>
                </div>
              ))}
            </div>

            <div className="border-top pt-3">
              <div className="d-flex justify-content-between small text-muted mb-2">
                <span>Subtotal ({itemCount} items)</span>
                <span>${total.toFixed(2)}</span>
              </div>
              <div className="d-flex justify-content-between small text-muted mb-2">
                <span>Shipping</span>
                <span>FREE</span>
              </div>
              <div className="d-flex justify-content-between small text-muted mb-3">
                <span>Tax</span>
                <span>${(total * 0.08).toFixed(2)}</span>
              </div>
              <div className="d-flex justify-content-between fs-5 fw-bold text-dark pt-2 border-top">
                <span>Total</span>
                <span>${(total * 1.08).toFixed(2)}</span>
              </div>
            </div>

            <div className="mt-4 p-3 bg-primary bg-opacity-10 rounded-3">
              <h6 className="small fw-semibold text-primary mb-2">
                🛡️ Secure Checkout
              </h6>
              <p className="text-primary small mb-0">
                This is a demo checkout. No real payment will be processed.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Checkout;
