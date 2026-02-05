import React from "react";
import { Link } from "react-router-dom";
import data from "../../../posts.json";

export default function Blog() {
  const { posts } = data;

  const uniqueAuthors = [...new Set(posts.map((p) => p.author.name))].length;

  return (
    <div className="container py-5 mt-5 bg-dark">
      <div className="text-center mb-5">
        <h1 className="display-4 text-white">المدونة</h1>
        <p className="text-white">
          اكتشف مقالات ودروس متخصصة في فن التصوير الفوتوغرافي
        </p>
      </div>

      <div className="row g-4 flex-row-reverse">
        {posts.map((post) => (
          <div key={post.id} className="col-md-6 col-lg-4">
            <div className="card h-100 bg-dark text-white border-secondary">
              <img src={post.image} className="card-img-top" alt={post.title} />

              <div className="card-body text-end">
                <div className="d-flex justify-content-end gap-2 mb-3">
                  {post.featured && (
                    <span className="badge bg-warning text-dark">مميز</span>
                  )}
                  <span className="badge bg-secondary">{post.category}</span>
                </div>

                <span className="small text-muted">{post.readTime}</span>

                <h5 className="card-title mt-2">{post.title}</h5>

                <p className="card-text">{post.excerpt}</p>

                <div className="d-flex align-items-center justify-content-between mt-3 pt-3 border-top border-secondary">
                  <Link
                    to={`/blog/${post.slug}`}
                    className="btn btn-sm btn-primary"
                  >
                    اقرأ
                  </Link>

                  <div className="d-flex align-items-center gap-2">
                    <div className="text-end">
                      <p className="mb-0 small fw-bold">{post.author.name}</p>
                      <p className="mb-0 small text-muted">{post.date}</p>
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

      <div className="row g-4 mt-5 py-5 bg-black rounded text-center">
        <div className="col-md-4">
          <h2 className="text-warning">{posts.length}</h2>
          <p className="text-white mb-0">مقالة متاحة</p>
        </div>

        <div className="col-md-4">
          <h2 className="text-warning">
            {[...new Set(posts.map((p) => p.category))].length}
          </h2>
          <p className="text-white mb-0">تصنيف مختلف</p>
        </div>

        <div className="col-md-4">
          <h2 className="text-warning">{uniqueAuthors}</h2>
          <p className="text-white mb-0">كاتب محترف</p>
        </div>
      </div>
    </div>
  );
}
