import React from "react";
import { Link } from "react-router-dom";

function Navbar() {
  return (
    <div>
      <div>
        <nav className="navbar w-100 d-flex justify-content-between border position-sticky py-3 bg-white">
          <div className="d-flex flex-row align-items-center justify-content-center">
            <div className="overflow-y-hidden">
              <Link className="navbar-brand mb-0 text-primary ps-3" to="/">
                <i className="fa-solid fa-bus-side fs-5"></i>
                <span className="ps-1 fs-4">BlueBus</span>
              </Link>
            </div>
          </div>
          <div className="d-flex flex-row gap-3 pe-3">
            <Link
              to="/"
              className=" text-primary text-decoration-none text-dark border-none"
            >
              Home
            </Link>
            <Link
              to="/contact"
              className=" text-primary text-decoration-none text-dark border-none"
            >
              Contact
            </Link>
          </div>
        </nav>
      </div>
    </div>
  );
}

export default Navbar;
