import React, { useEffect } from "react";

export interface Toast {
  id: string;
  message: string;
  type: "success" | "error" | "info" | "warning";
  duration?: number;
}

interface ToastProps {
  toast: Toast;
  onRemove: (id: string) => void;
}

const ToastNotification: React.FC<ToastProps> = ({ toast, onRemove }) => {
  useEffect(() => {
    const timer = setTimeout(() => {
      onRemove(toast.id);
    }, toast.duration || 3000);

    return () => clearTimeout(timer);
  }, [toast.id, toast.duration, onRemove]);

  const getToastClass = () => {
    switch (toast.type) {
      case "success":
        return "toast-success bg-success";
      case "error":
        return "toast-error bg-danger";
      case "warning":
        return "toast-warning bg-warning";
      case "info":
        return "toast-info bg-info";
      default:
        return "toast-default bg-secondary";
    }
  };

  const getIcon = () => {
    switch (toast.type) {
      case "success":
        return "✅";
      case "error":
        return "❌";
      case "warning":
        return "⚠️";
      case "info":
        return "ℹ️";
      default:
        return "📝";
    }
  };

  return (
    <div
      className={`toast show ${getToastClass()} text-white animate-slide-in`}
      style={{ minWidth: "300px", maxWidth: "400px" }}
    >
      <span className="fs-5 me-2">{getIcon()}</span>
      <span className="flex-fill fw-medium">{toast.message}</span>
      <button
        type="button"
        className="btn-close btn-close-white ms-2"
        onClick={() => onRemove(toast.id)}
      ></button>
    </div>
  );
};

interface ToastContainerProps {
  toasts: Toast[];
  onRemove: (id: string) => void;
}

const ToastContainer: React.FC<ToastContainerProps> = ({
  toasts,
  onRemove,
}) => {
  return (
    <div className="position-fixed top-0 end-0 p-3" style={{ zIndex: 9999 }}>
      {toasts.map((toast) => (
        <ToastNotification key={toast.id} toast={toast} onRemove={onRemove} />
      ))}
    </div>
  );
};

export default ToastContainer;
