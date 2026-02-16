import React from "react";
import { Link } from "react-router-dom";
import type { BlogPost } from "../../content/posts";

export function PostCard({ post }: { post: BlogPost }) {
  return (
    <article className="group rounded-2xl bg-white border border-slate-100 overflow-hidden hover:shadow-sm transition">
      <Link to={`/blog/${post.slug}`} className="block">
        <div className="aspect-[16/9] overflow-hidden">
          <img
            src={post.heroImage.src}
            alt={post.heroImage.alt}
            className="h-full w-full object-cover group-hover:scale-[1.02] transition"
            loading="lazy"
          />
        </div>
        <div className="p-5">
          <h2 className="font-heading text-xl text-slate-800">
            {post.title}
          </h2>
          <p className="mt-2 text-slate-700 leading-relaxed">
            {post.excerpt}
          </p>
          <p className="mt-3 text-sm text-slate-500">
            Read
          </p>
        </div>
      </Link>
    </article>
  );
}
