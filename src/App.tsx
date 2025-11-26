import { useState } from "react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Provider } from "react-redux";
import { store } from "./store";
import { ToastProvider } from "./contexts/ToastContext";
import { useToast } from "./hooks/useToast";
import Header from "./components/Header";
import Home from "./components/Home";
import ShoppingCart from "./components/ShoppingCart";
import Checkout from "./components/Checkout";
import CheckoutSuccess from "./components/CheckoutSuccess";
import ToastContainer from "./components/ToastContainer";

// Create a client
const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 5 * 60 * 1000, // 5 minutes
      refetchOnWindowFocus: false,
    },
  },
});

type AppView = "home" | "cart" | "checkout" | "success";

const AppContent: React.FC = () => {
  const [currentView, setCurrentView] = useState<AppView>("home");
  const { toasts, removeToast } = useToast();

  const renderContent = () => {
    switch (currentView) {
      case "home":
        return <Home />;
      case "cart":
        return (
          <div
            className="modal d-block"
            style={{ backgroundColor: "rgba(0,0,0,0.6)" }}
          >
            <div className="modal-dialog modal-xl modal-dialog-scrollable">
              <div className="modal-content">
                <div className="modal-header bg-light">
                  <h5 className="modal-title text-brand-primary fw-bold">
                    Shopping Cart
                  </h5>
                  <button
                    type="button"
                    className="btn-close"
                    onClick={() => setCurrentView("home")}
                  ></button>
                </div>
                <ShoppingCart
                  onContinueShopping={() => setCurrentView("home")}
                  onCheckout={() => setCurrentView("checkout")}
                />
              </div>
            </div>
          </div>
        );
      case "checkout":
        return (
          <div
            className="modal d-block"
            style={{ backgroundColor: "rgba(0,0,0,0.6)" }}
          >
            <div className="modal-dialog modal-xl modal-dialog-scrollable">
              <div className="modal-content">
                <div className="modal-header bg-light">
                  <h5 className="modal-title text-brand-primary fw-bold">
                    Checkout
                  </h5>
                  <button
                    type="button"
                    className="btn-close"
                    onClick={() => setCurrentView("cart")}
                  ></button>
                </div>
                <Checkout
                  onBack={() => setCurrentView("cart")}
                  onSuccess={() => setCurrentView("success")}
                />
              </div>
            </div>
          </div>
        );
      case "success":
        return (
          <div
            className="modal d-block"
            style={{ backgroundColor: "rgba(0,0,0,0.6)" }}
          >
            <div className="modal-dialog modal-lg modal-dialog-scrollable">
              <div className="modal-content">
                <div className="modal-header bg-success text-white">
                  <h5 className="modal-title fw-bold">Order Complete</h5>
                  <button
                    type="button"
                    className="btn-close btn-close-white"
                    onClick={() => setCurrentView("home")}
                  ></button>
                </div>
                <CheckoutSuccess
                  onContinueShopping={() => setCurrentView("home")}
                />
              </div>
            </div>
          </div>
        );
      default:
        return <Home />;
    }
  };

  return (
    <div className="min-vh-100 bg-light">
      <Header onCartClick={() => setCurrentView("cart")} />
      {renderContent()}
      <div className="toast-container-custom">
        <ToastContainer toasts={toasts} onRemove={removeToast} />
      </div>
    </div>
  );
};

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <Provider store={store}>
        <ToastProvider>
          <AppContent />
        </ToastProvider>
      </Provider>
    </QueryClientProvider>
  );
}

export default App;
