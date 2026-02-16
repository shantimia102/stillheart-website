import React from "react";

type Props = {
  imageSrc: string;
  imageAlt: string;
  title: string;
  intro: string;
};

export function WritingsBanner({ imageSrc, imageAlt, title, intro }: Props) {
  return (
    <section className="relative overflow-hidden rounded-2xl">
      <img
        src={imageSrc}
        alt={imageAlt}
        className="h-[280px] w-full object-cover md:h-[360px]"
        loading="eager"
      />
      <div className="absolute inset-0 bg-white/45 md:bg-white/40" />
      <div className="absolute inset-0 flex items-end">
        <div className="p-6 md:p-10 max-w-3xl">
          <h1 className="font-heading text-3xl md:text-4xl text-slate-800">
            {title}
          </h1>
          <p className="mt-3 text-slate-700 leading-relaxed">
            {intro}
          </p>
        </div>
      </div>
    </section>
  );
}
