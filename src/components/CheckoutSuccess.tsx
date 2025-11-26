import React from "react";

interface CheckoutSuccessProps {
  onContinueShopping: () => void;
}

const CheckoutSuccess: React.FC<CheckoutSuccessProps> = ({
  onContinueShopping,
}) => {
  return (
    <div className="modal-body">
      <div className="container-fluid">
        <div className="row justify-content-center">
          <div className="col-12 col-lg-10 col-xl-8">
            <div className="text-center mb-5">
              {/* Animated Success Icon */}
              <div className="position-relative mb-4">
                <div
                  className="bg-success bg-opacity-10 rounded-circle d-inline-flex align-items-center justify-content-center animate-bounce-in"
                  style={{ width: "120px", height: "120px" }}
                >
                  <div
                    className="bg-success rounded-circle d-flex align-items-center justify-content-center animate-pulse-success"
                    style={{ width: "80px", height: "80px" }}
                  >
                    <svg
                      width="40"
                      height="40"
                      fill="white"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={3}
                        d="M5 13l4 4L19 7"
                      />
                    </svg>
                  </div>
                </div>
              </div>

              <h1 className="display-4 fw-bold text-success mb-3 animate-slide-in">
                Order Confirmed! 🎉
              </h1>
              <p className="fs-4 text-muted mb-4">
                Thank you for your purchase!
              </p>
              <div className="text-brand-primary fs-5 fw-semibold">
                Your order has been successfully processed
              </div>
            </div>

            {/* Order Timeline */}
            <div className="card border-0 shadow-sm mb-4">
              <div className="card-header bg-brand-primary text-white text-center">
                <h3 className="card-title mb-0 fw-bold">
                  <i className="bi bi-clock-history me-2"></i>
                  What happens next?
                </h3>
              </div>
              <div className="card-body p-5">
                <div className="row g-5">
                  <div className="col-md-4 text-center">
                    <div className="mb-4">
                      <div
                        className="bg-primary bg-opacity-10 rounded-circle d-inline-flex align-items-center justify-content-center mb-3"
                        style={{ width: "70px", height: "70px" }}
                      >
                        <span
                          className="badge bg-primary rounded-circle fs-5 fw-bold"
                          style={{
                            width: "45px",
                            height: "45px",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                          }}
                        >
                          1
                        </span>
                      </div>
                    </div>
                    <h4 className="fw-bold text-primary mb-3">
                      Order Processing
                    </h4>
                    <p className="text-muted mb-0">
                      We're carefully preparing your items for shipment and
                      ensuring quality
                    </p>
                  </div>

                  <div className="col-md-4 text-center">
                    <div className="mb-4">
                      <div
                        className="bg-warning bg-opacity-10 rounded-circle d-inline-flex align-items-center justify-content-center mb-3"
                        style={{ width: "70px", height: "70px" }}
                      >
                        <span
                          className="badge bg-warning rounded-circle fs-5 fw-bold"
                          style={{
                            width: "45px",
                            height: "45px",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                          }}
                        >
                          2
                        </span>
                      </div>
                    </div>
                    <h4 className="fw-bold text-warning mb-3">
                      Shipping Confirmation
                    </h4>
                    <p className="text-muted mb-0">
                      You'll receive detailed tracking information via email
                      once shipped
                    </p>
                  </div>

                  <div className="col-md-4 text-center">
                    <div className="mb-4">
                      <div
                        className="bg-success bg-opacity-10 rounded-circle d-inline-flex align-items-center justify-content-center mb-3"
                        style={{ width: "70px", height: "70px" }}
                      >
                        <span
                          className="badge bg-success rounded-circle fs-5 fw-bold"
                          style={{
                            width: "45px",
                            height: "45px",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                          }}
                        >
                          3
                        </span>
                      </div>
                    </div>
                    <h4 className="fw-bold text-success mb-3">Fast Delivery</h4>
                    <p className="text-muted mb-0">
                      Your order will arrive safely within 3-5 business days
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Demo Notice */}
            <div
              className="alert alert-warning border-0 shadow-sm mb-4"
              role="alert"
            >
              <div className="d-flex align-items-center">
                <div className="fs-4 me-3">⚠️</div>
                <div>
                  <h6 className="alert-heading mb-1 fw-bold">Demo Notice</h6>
                  <p className="mb-0 small">
                    This was a demo checkout - no actual payment was processed
                    and no real order was placed.
                  </p>
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="row justify-content-center mb-5">
              <div className="col-auto">
                <div className="d-flex flex-column flex-sm-row gap-4">
                  <button
                    onClick={onContinueShopping}
                    className="btn btn-brand-primary btn-lg px-5 py-3 hover-shadow"
                  >
                    <i className="bi bi-arrow-left me-2"></i>
                    Continue Shopping
                  </button>
                  <button
                    onClick={() => window.print()}
                    className="btn btn-outline-secondary btn-lg px-5 py-3 hover-shadow"
                  >
                    <i className="bi bi-printer me-2"></i>
                    Print Receipt
                  </button>
                </div>
              </div>
            </div>

            {/* Contact Info */}
            <div className="card border-0 bg-light shadow-sm">
              <div className="card-body text-center py-5">
                <h5 className="card-title text-muted mb-4">
                  <i className="bi bi-headset me-2"></i>
                  Need Help With Your Order?
                </h5>
                <p className="mb-4 fs-6">
                  Our customer support team is here to assist you
                </p>
                <div className="row justify-content-center g-4">
                  <div className="col-sm-6 col-md-5">
                    <div className="d-flex align-items-center justify-content-center gap-3">
                      <i className="bi bi-envelope-fill text-primary fs-4"></i>
                      <div className="text-start">
                        <div className="small text-muted">Email Support</div>
                        <div className="text-primary fw-medium">
                          support@shophub.com
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="col-sm-6 col-md-5">
                    <div className="d-flex align-items-center justify-content-center gap-3">
                      <i className="bi bi-telephone-fill text-primary fs-4"></i>
                      <div className="text-start">
                        <div className="small text-muted">Phone Support</div>
                        <div className="text-primary fw-medium">
                          (555) 123-4567
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CheckoutSuccess;
