import React from "react";
import { NavLink } from "react-router-dom";

export default function Navbar() {
  return (
    <>
      <nav className=" fixed-top bg-dark ">
        <div className="container d-flex flex-row-reverse align-items-center justify-content-between p-3">
          <div className="d-flex align-items-center gap-2">
            <i className="fa fa-search text-white"></i>
            <button className="btn btn-primary btn-sm">ابدأ القراءة</button>
          </div>

          <ul className="list-unstyled d-flex mb-0 gap-3">
            <li>
              <NavLink className="nav-link text-white fw-bold" to="/about">
                من نحن
              </NavLink>
            </li>
            <li>
              <NavLink className="nav-link text-white fw-bold" to="/blog">
                المدونة
              </NavLink>
            </li>
            <li>
              <NavLink className="nav-link text-white fw-bold" to="/">
                الرئيسية
              </NavLink>
            </li>
          </ul>

          <h1 className="m-0 text-white">
            <i className="fa-solid fa-camera me-2"></i>عدسة
          </h1>
        </div>
      </nav>
    </>
  );
}
