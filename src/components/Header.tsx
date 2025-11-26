import React from "react";
import { useAppSelector } from "../hooks/redux";

interface HeaderProps {
  onCartClick: () => void;
}

const Header: React.FC<HeaderProps> = ({ onCartClick }) => {
  const cartItems = useAppSelector((state) => state.cart.items);
  const cartTotal = useAppSelector((state) => state.cart.total);
  const itemCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <header className="navbar navbar-expand-lg bg-brand-primary shadow-lg sticky-top">
      <div className="container-fluid">
        <div className="navbar-brand text-white fw-bold fs-3">✨ LuxeStore</div>

        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav me-auto">
            <li className="nav-item">
              <a className="nav-link text-white-50 hover-text-white" href="#">
                Home
              </a>
            </li>
            <li className="nav-item">
              <a className="nav-link text-white-50 hover-text-white" href="#">
                Categories
              </a>
            </li>
            <li className="nav-item">
              <a className="nav-link text-white-50 hover-text-white" href="#">
                About
              </a>
            </li>
            <li className="nav-item">
              <a className="nav-link text-white-50 hover-text-white" href="#">
                Contact
              </a>
            </li>
          </ul>

          <div className="d-flex align-items-center gap-3">
            <button
              onClick={onCartClick}
              className="btn btn-outline-light position-relative fs-4"
              title="View Shopping Cart"
            >
              🛒
              {itemCount > 0 && (
                <span className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger">
                  {itemCount}
                </span>
              )}
            </button>
            <div className="text-white fw-bold fs-5">
              ${cartTotal.toFixed(2)}
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
