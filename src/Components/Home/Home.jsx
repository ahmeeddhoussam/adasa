import React from "react";
import { Link } from "react-router-dom";
import data from "../../../posts.json";

export default function Home() {
  const { posts } = data;
  const featuredPosts = posts.filter((post) => post.featured);
  const latestPosts = posts.slice(3, 9);

  const categories = [
    {
      name: "إضاءة",
      count: posts.filter((p) => p.category === "إضاءة").length,
    },
    {
      name: "بورتريه",
      count: posts.filter((p) => p.category === "بورتريه").length,
    },
    {
      name: "مناظر طبيعية",
      count: posts.filter((p) => p.category === "مناظر طبيعية").length,
    },
    {
      name: "تقنيات",
      count: posts.filter((p) => p.category === "تقنيات").length,
    },
  ];

  return (
    <>
      {/* sec1 */}
      <section id="sec1" className="text-center py-5 vh-100 bg-dark">
        <div className="container d-flex flex-column align-items-center gap-3">
          <div className="d-flex align-items-center gap-2">
            <span>مرحباً بك في عدسة</span>
          </div>

          <h1>
            اكتشف فن
            <br />
            التصوير الفوتوغرافي
          </h1>

          <p className="w-50">
            انغمس في أسرار المحترفين ونصائح عملية لتطوير مهاراتك في التصوير.
          </p>

          <div className="d-flex gap-3 justify-content-center mt-2">
            <Link to="/blog" className="btn btn-primary">
              استكشف المقالات <i className="fa-solid fa-arrow-left ms-2"></i>
            </Link>

            <Link to="/about" className="btn btn-outline-primary">
              اعرف المزيد <i className="fa-regular fa-circle-question ms-2"></i>
            </Link>
          </div>

          <div className="row flex-row-reverse g-4 mt-4 w-100 justify-content-center">
            <div className="col-md-3">
              <div className="item d-flex flex-column align-items-center py-4">
                <i className="fa-solid fa-pen-nib mb-2"></i>
                <span>6</span>
                <span>كاتب</span>
              </div>
            </div>

            <div className="col-md-3">
              <div className="item d-flex flex-column align-items-center py-4">
                <i className="fa-solid fa-folder-open mb-2"></i>
                <span>4</span>
                <span>تصنيفات</span>
              </div>
            </div>

            <div className="col-md-3">
              <div className="item d-flex flex-column align-items-center py-4">
                <i className="fa-solid fa-users mb-2"></i>
                <span>10+ ألف</span>
                <span>قارئ</span>
              </div>
            </div>

            <div className="col-md-3">
              <div className="item d-flex flex-column align-items-center py-4">
                <i className="fa-regular fa-newspaper mb-2"></i>
                <span>50+</span>
                <span>مقالة</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* sec2 - Featured Posts */}
      <section id="sec2" className="py-5 bg-dark">
        <div className="container">
          <div className="d-flex flex-row-reverse justify-content-between align-items-center mb-4">
            <div className="text-end">
              <span className="badge bg-primary mb-2">مميز</span>
              <h2 className="text-white">مقالات مختارة</h2>
              <p className="text-white">محتوى منتقى لبدء رحلة تعلمك</p>
            </div>
            <Link to="/blog" className="text-decoration-none">
              عرض الكل <i className="fa-solid fa-arrow-left ms-2"></i>
            </Link>
          </div>

          <div className="row g-4 flex-row-reverse">
            {featuredPosts.map((post) => (
              <div key={post.id} className="col-md-4">
                <div className="card h-100">
                  <img
                    src={post.image}
                    className="card-img-top"
                    alt={post.title}
                  />
                  <div className="card-body text-end">
                    <div className="d-flex justify-content-end gap-2 mb-3">
                      <span className="badge bg-secondary">
                        {post.category}
                      </span>
                      <span className="badge bg-warning text-dark">مميز</span>
                    </div>
                    <span className="text-white small">{post.readTime}</span>
                    <h5 className="card-title mt-2 text-white">{post.title}</h5>
                    <p className="card-text text-white">{post.excerpt}</p>
                    <div className="d-flex align-items-center justify-content-between mt-3 pt-3 border-top">
                      <Link
                        to={`/blog/${post.slug}`}
                        className="text-decoration-none"
                      >
                        اقرأ المقال
                      </Link>
                      <div className="d-flex align-items-center gap-2">
                        <div className="text-end">
                          <p className="mb-0 small fw-bold text-white">
                            {post.author.name}
                          </p>
                          <p className="mb-0 text-white small">{post.date}</p>
                        </div>
                        <img
                          src={post.author.avatar}
                          alt={post.author.name}
                          className="rounded-circle"
                          width="40"
                          height="40"
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* sec3 - Categories */}
      <section id="sec3" className="py-5 bg-dark">
        <div className="container">
          <div className="text-center mb-5">
            <span className="badge bg-primary mb-2">التصنيفات</span>
            <h2 className="text-white">استكشف حسب الموضوع</h2>
            <p className="text-white">اعثر على محتوى مصمم حسب اهتماماتك</p>
          </div>

          <div className="row g-4">
            {categories.map((cat, index) => (
              <div key={index} className="col-md-3 col-6">
                <Link
                  to={`/blog?category=${cat.name}`}
                  className="text-decoration-none"
                >
                  <div className="card text-center p-4 h-100">
                    <i className="fa-solid fa-camera fa-3x mb-3 text-primary"></i>
                    <h5 className="fw-bold text-white">{cat.name}</h5>
                    <p className="text-white mb-0">{cat.count} مقالة</p>
                  </div>
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* sec4 - Latest Posts */}
      <section id="sec4" className="py-5 bg-dark">
        <div className="container">
          <div className="d-flex flex-row-reverse justify-content-between align-items-center mb-4">
            <div className="text-end">
              <h2 className="text-white">أحدث المقالات</h2>
              <p className="text-white">محتوى جديد طازج من المطبعة</p>
            </div>
            <Link to="/blog" className="text-decoration-none">
              عرض جميع المقالات <i className="fa-solid fa-arrow-left ms-2"></i>
            </Link>
          </div>

          <div className="row g-4 flex-row-reverse">
            {latestPosts.map((post) => (
              <div key={post.id} className="col-md-4">
                <div className="card h-100">
                  <img
                    src={post.image}
                    className="card-img-top"
                    alt={post.title}
                  />
                  <div className="card-body text-end">
                    <div className="d-flex justify-content-end gap-2 mb-3">
                      <span className="badge bg-secondary">
                        {post.category}
                      </span>
                    </div>
                    <span className="text-white small">{post.readTime}</span>
                    <p className="text-white small mt-1">{post.date}</p>
                    <h5 className="card-title text-white">{post.title}</h5>
                    <p className="card-text text-white">{post.excerpt}</p>
                    <div className="d-flex align-items-center gap-2 mt-3 pt-3 border-top">
                      <div className="text-end">
                        <p className="mb-0 small fw-bold text-white">
                          {post.author.name}
                        </p>
                        <p className="mb-0 text-white small">
                          {post.author.role}
                        </p>
                      </div>
                      <img
                        src={post.author.avatar}
                        alt={post.author.name}
                        className="rounded-circle"
                        width="40"
                        height="40"
                      />
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* sec5 - Newsletter */}
      <section id="sec5" className="py-5 bg-primary text-white">
        <div className="container text-center">
          <h2 className="mb-3">اشترك في نشرتنا الإخبارية</h2>
          <p className="mb-4">
            احصل على نصائح التصوير الحصرية ودروس جديدة مباشرة في بريدك
            الإلكتروني
          </p>

          <div className="row justify-content-center">
            <div className="col-md-6">
              <div className="input-group mb-3">
                <button className="btn btn-light fw-bold" type="button">
                  اشترك الآن
                </button>
                <input
                  type="email"
                  className="form-control text-end"
                  placeholder="أدخل بريدك الإلكتروني"
                />
              </div>
              <p className="small">
                انضم لـ +10,000 مصور • بدون إزعاج • إلغاء الاشتراك في أي وقت
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
