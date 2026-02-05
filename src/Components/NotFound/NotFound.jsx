import React from "react";
import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <div className="d-flex flex-column justify-content-center align-items-center vh-100 text-center bg-dark">
      <i className="fa-solid fa-triangle-exclamation fa-5x mb-4 text-warning"></i>
      <h1 className="display-1 fw-bold text-white">404</h1>
      <h3 className="mb-3 text-white">الصفحة غير موجودة</h3>
      <p className="text-white mb-4">
        عذراً، الصفحة التي تبحث عنها غير موجودة أو تم نقلها.
      </p>
      <Link to="/" className="btn btn-primary">
        <i className="fa-solid fa-house me-2"></i>
        العودة للرئيسية
      </Link>
    </div>
  );
}
