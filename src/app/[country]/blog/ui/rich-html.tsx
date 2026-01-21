"use client";
import { useEffect } from "react";

export default function RichHtml({ html }: { html: string }) {
  useEffect(() => {
    const root = document.querySelector(".blog-content");
    if (!root) return;

    root.querySelectorAll("table").forEach((table) => {
      // si ya está envuelta, salimos
      if (table.parentElement?.classList.contains("table-wrap")) return;

      const wrap = document.createElement("figure");
      wrap.className =
        // igual al sitio de referencia
        "table-wrap overflow-x-scroll md:overflow-x-auto overflow-y-hidden mb-[20px] md:mb-[30px] max-w-[calc(100vw-20px)] mx-auto";
      // opcional: rayado tipo wordpress
      wrap.classList.add("is-style-stripes");

      // insertamos wrapper
      table.parentElement?.insertBefore(wrap, table);
      wrap.appendChild(table);

      // clases utilitarias a la tabla
      table.classList.add("table-auto", "w-max", "md:w-full");

      // clases por celda (min/max width por columna)
      table
        .querySelectorAll("th,td")
        .forEach((c) => c.classList.add(
          "px-[0.5625rem]", // 9px
          "py-[0.625rem]",  // 10px
          "h-[16px]",
          "min-w-[200px]",
          "max-w-[400px]",
          "md:min-w-0",
          "md:max-w-none",
          "align-middle",
          "break-words" // permite cortar palabras/urls largas
        ));
    });
  }, [html]);

  return (
    <div className="prose prose-invert prose-lg max-w-none">
      <div
        className="blog-content text-gray-300 leading-relaxed"
        dangerouslySetInnerHTML={{ __html: html }}
        style={{ fontSize: "1.125rem", lineHeight: "1.75" }}
      />
    </div>
  );
}
