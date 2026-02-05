import React from "react";
import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="bg-dark text-white">
      <div className="container py-5">
        <div className="row g-4 align-items-start flex-row-reverse">
          <div className="col-12 col-md-3 text-end">
            <h6 className="mb-3">ابق على اطلاع</h6>
            <p className="small text-muted">
              اشترك للحصول على أحدث المقالات والتحديثات.
            </p>

            <input
              className="form-control w-100 mb-3 text-end"
              type="email"
              placeholder="أدخل بريدك الإلكتروني"
              dir="rtl"
            />

            <button className="btn btn-primary w-100" type="button">
              اشترك
            </button>
          </div>

          <div className="col-12 col-md-3 text-end">
            <h6 className="mb-3">التصنيفات</h6>
            <ul className="list-unstyled">
              <li className="mb-2">
                <Link to="/blog?category=تقنيات">تقنيات</Link>
              </li>
              <li className="mb-2">
                <Link to="/blog?category=مناظر طبيعية">مناظر طبيعية</Link>
              </li>
              <li className="mb-2">
                <Link to="/blog?category=بورتريه">بورتريه</Link>
              </li>
              <li className="mb-2">
                <Link to="/blog?category=إضاءة">إضاءة</Link>
              </li>
            </ul>
          </div>

          <div className="col-12 col-md-3 text-end">
            <h6 className="mb-3">استكشف</h6>
            <ul className="list-unstyled">
              <li className="mb-2">
                <Link to="/about">من نحن</Link>
              </li>
              <li className="mb-2">
                <Link to="/blog">المدونة</Link>
              </li>
              <li className="mb-2">
                <Link to="/">الرئيسية</Link>
              </li>
            </ul>
          </div>

          <div className="col-12 col-md-3 text-end">
            <div className="d-flex justify-content-end align-items-center gap-3 mb-3">
              <h4 className="m-0 fw-bold">
                <i className="fa-solid fa-camera me-2"></i>عدسة
              </h4>
            </div>

            <p className="text-muted mb-3">
              مدونة متخصصة في فن التصوير الفوتوغرافي. نشارك معكم أسرار المحترفين
              ونصائح عملية لتطوير مهاراتكم.
            </p>

            <div className="d-flex justify-content-end gap-3 mt-3">
              <a
                href="https://youtube.com/@adasah"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="YouTube"
              >
                <i className="fa-brands fa-youtube fa-lg"></i>
              </a>
              <a
                href="https://linkedin.com/company/adasah"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
              >
                <i className="fa-brands fa-linkedin-in fa-lg"></i>
              </a>
              <a
                href="https://github.com/adasah"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
              >
                <i className="fa-brands fa-github fa-lg"></i>
              </a>
              <a
                href="https://twitter.com/adasah"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="X"
              >
                <i className="fa-brands fa-x-twitter fa-lg"></i>
              </a>
            </div>
          </div>
        </div>

        <hr className="my-4 border-secondary" />

        <div className="d-flex flex-row-reverse justify-content-between align-items-center flex-wrap gap-3">
          <div className="d-flex flex-row-reverse gap-4">
            <Link to="/terms">شروط الخدمة</Link>
            <Link to="/privacy">سياسة الخصوصية</Link>
          </div>

          <p className="m-0 text-center text-muted">
            © 2026 عدسة. صنع بـ <span className="heart">♥</span> جميع الحقوق
            محفوظة.
          </p>
        </div>
      </div>
    </footer>
  );
}
