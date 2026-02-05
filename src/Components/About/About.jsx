import React from "react";
import data from "../../../posts.json";

export default function About() {
  const { posts } = data;

  const uniqueAuthors = [
    ...new Set(posts.map((p) => JSON.stringify(p.author))),
  ].map((a) => JSON.parse(a));

  const categories = [...new Set(posts.map((p) => p.category))].length;

  return (
    <>
      {/* sec1 */}
      <section id="sec1" className="container text-center my-5 py-5 bg-dark">
        <span className="badge bg-primary mb-3">من نحن</span>
        <h1 className="display-4 mb-4 text-white">
          مهمتنا هي الإعلام والإلهام
        </h1>
        <p className="w-75 mx-auto text-white">
          مدونة متخصصة في فن التصوير الفوتوغرافي، نشارك معكم أسرار المحترفين
          ونصائح عملية لتطوير مهاراتكم. نؤمن بأن التصوير الفوتوغرافي هو فن يمكن
          لأي شخص تعلمه وإتقانه مع الممارسة والتوجيه الصحيح.
        </p>

        <div className="row g-4 mt-5 flex-row-reverse">
          <div className="col-md-3 col-6">
            <div className="p-4">
              <i className="fa-solid fa-pen-nib fa-2x mb-3 text-primary"></i>
              <h3 className="fw-bold text-white">{uniqueAuthors.length}</h3>
              <p className="text-white mb-0">كاتب محترف</p>
            </div>
          </div>
          <div className="col-md-3 col-6">
            <div className="p-4">
              <i className="fa-solid fa-newspaper fa-2x mb-3 text-primary"></i>
              <h3 className="fw-bold text-white">+{posts.length}</h3>
              <p className="text-white mb-0">مقالة منشورة</p>
            </div>
          </div>
          <div className="col-md-3 col-6">
            <div className="p-4">
              <i className="fa-solid fa-users fa-2x mb-3 text-primary"></i>
              <h3 className="fw-bold text-white">+10ألف</h3>
              <p className="text-white mb-0">قارئ نشط</p>
            </div>
          </div>
          <div className="col-md-3 col-6">
            <div className="p-4">
              <i className="fa-solid fa-folder-open fa-2x mb-3 text-primary"></i>
              <h3 className="fw-bold text-white">{categories}</h3>
              <p className="text-white mb-0">تصنيفات متنوعة</p>
            </div>
          </div>
        </div>
      </section>

      {/* sec2 */}
      <section id="sec2" className="py-5 bg-dark">
        <div className="container text-center">
          <span className="badge bg-primary mb-3">فريقنا</span>
          <h2 className="mb-3 text-white">تعرف على كتابنا</h2>
          <p className="text-white mb-5">
            فريقنا من المصورين والكتاب ذوي الخبرة شغوفون بمشاركة معرفتهم مع
            المجتمع.
          </p>

          <div className="row g-4 flex-row-reverse">
            {uniqueAuthors.map((author, index) => (
              <div key={index} className="col-md-4">
                <div className="card p-4 bg-dark">
                  <img
                    src={author.avatar}
                    alt={author.name}
                    className="rounded-circle mx-auto mb-3"
                    width="100"
                    height="100"
                  />
                  <h5 className="mb-2 text-white">{author.name}</h5>
                  <p className="text-white mb-3">{author.role}</p>
                  <div className="d-flex justify-content-center gap-2">
                    <a href="#" className="btn btn-sm btn-outline-primary">
                      <i className="fa-brands fa-linkedin-in"></i>
                    </a>
                    <a href="#" className="btn btn-sm btn-outline-primary">
                      <i className="fa-brands fa-github"></i>
                    </a>
                    <a href="#" className="btn btn-sm btn-outline-primary">
                      <i className="fa-brands fa-x-twitter"></i>
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
