"use client";
import { jsxs as h, jsx as t, Fragment as r } from "react/jsx-runtime";
import { useId as c } from "react";
const s = ["mail", "contacts", "data", "files", "automation", "integrations", "forms", "team", "security", "usage", "reports", "start"];
function M({ name: d = "mail", size: l = 160, className: f = "", label: i }) {
  const e = c().replace(/:/g, ""), a = () => {
    switch (d) {
      case "mail":
        return /* @__PURE__ */ h(r, { children: [
          /* @__PURE__ */ t("path", { d: "M38 54 80 24l42 30v47H38Z", fill: "var(--th-brand,#B7F59B)" }),
          /* @__PURE__ */ t("path", { d: "M51 63V32h58v39", fill: "#fffef7" }),
          /* @__PURE__ */ t("path", { d: "m38 54 42 32 42-32M38 101l32-27m52 27L90 74" }),
          /* @__PURE__ */ t("path", { d: "M64 45h31M64 54h24" }),
          /* @__PURE__ */ t("path", { d: "M119 30c7-13 18-8 12 2-5 7-12 6-12 6Z", fill: "#dcd5ff" })
        ] });
      case "contacts":
        return /* @__PURE__ */ h(r, { children: [
          /* @__PURE__ */ t("rect", { x: "35", y: "28", width: "87", height: "76", rx: "12", fill: "#fffef7" }),
          /* @__PURE__ */ t("path", { d: "M35 47h87" }),
          /* @__PURE__ */ t("circle", { cx: "51", cy: "38", r: "2", fill: "#17251b" }),
          /* @__PURE__ */ t("circle", { cx: "59", cy: "38", r: "2", fill: "#17251b" }),
          /* @__PURE__ */ t("circle", { cx: "57", cy: "68", r: "9", fill: "var(--th-brand,#B7F59B)" }),
          /* @__PURE__ */ t("path", { d: "M44 91c0-18 26-18 26 0", fill: "var(--th-brand,#B7F59B)" }),
          /* @__PURE__ */ t("path", { d: "M81 63h27M81 73h19M81 88h23" }),
          /* @__PURE__ */ t("rect", { x: "107", y: "83", width: "25", height: "25", rx: "8", fill: "#ddd6fe" }),
          /* @__PURE__ */ t("path", { d: "M119 89v13M113 96h13" })
        ] });
      case "data":
        return /* @__PURE__ */ h(r, { children: [
          /* @__PURE__ */ t("rect", { x: "31", y: "26", width: "94", height: "80", rx: "13", fill: "#fffef7" }),
          /* @__PURE__ */ t("path", { d: "M45 40h31M45 48h20M45 91h65" }),
          /* @__PURE__ */ t("rect", { x: "49", y: "69", width: "13", height: "22", rx: "3", fill: "#dcd5ff" }),
          /* @__PURE__ */ t("rect", { x: "71", y: "58", width: "13", height: "33", rx: "3", fill: "var(--th-brand,#B7F59B)" }),
          /* @__PURE__ */ t("rect", { x: "93", y: "47", width: "13", height: "44", rx: "3", fill: "#f4d89c" }),
          /* @__PURE__ */ t("path", { d: "m112 26 10-11 10 11M122 15v21" })
        ] });
      case "files":
        return /* @__PURE__ */ h(r, { children: [
          /* @__PURE__ */ t("path", { d: "M33 42a8 8 0 0 1 8-8h28l12 12h42v53a8 8 0 0 1-8 8H41a8 8 0 0 1-8-8Z", fill: "var(--th-brand,#B7F59B)" }),
          /* @__PURE__ */ t("path", { d: "m48 61-4-36 55-5 5 50", fill: "#fffef7" }),
          /* @__PURE__ */ t("path", { d: "m58 36 30-3M59 46l21-2" }),
          /* @__PURE__ */ t("path", { d: "M29 58h98l-8 49H38Z", fill: "#dcd5ff" }),
          /* @__PURE__ */ t("path", { d: "M66 78h27M66 87h17" })
        ] });
      case "automation":
        return /* @__PURE__ */ h(r, { children: [
          /* @__PURE__ */ t("path", { d: "M80 45v22H43v18m37-18h37v18", fill: "none" }),
          /* @__PURE__ */ t("rect", { x: "58", y: "18", width: "44", height: "30", rx: "9", fill: "#fffef7" }),
          /* @__PURE__ */ t("path", { d: "m79 23-8 12h8l-2 8 12-14h-9l3-6", fill: "var(--th-brand,#B7F59B)" }),
          /* @__PURE__ */ t("rect", { x: "22", y: "84", width: "42", height: "28", rx: "9", fill: "var(--th-brand,#B7F59B)" }),
          /* @__PURE__ */ t("rect", { x: "96", y: "84", width: "42", height: "28", rx: "9", fill: "#ddd6fe" }),
          /* @__PURE__ */ t("path", { d: "m34 98 7 5 12-13m54 5h20m-20 6h13" })
        ] });
      case "integrations":
        return /* @__PURE__ */ h(r, { children: [
          /* @__PURE__ */ t("path", { d: "M44 34h21c-2-15 24-15 22 0h25v23c15-3 16 23 0 21v25H87c3 15-23 15-21 0H44V79c-15 1-16-24 0-22Z", fill: "var(--th-brand,#B7F59B)" }),
          /* @__PURE__ */ t("path", { d: "M44 57v22m43-45H66m46 23v21m-25 25H66" }),
          /* @__PURE__ */ t("circle", { cx: "79", cy: "69", r: "13", fill: "#fffef7" }),
          /* @__PURE__ */ t("path", { d: "m73 69 4 4 9-10" })
        ] });
      case "forms":
        return /* @__PURE__ */ h(r, { children: [
          /* @__PURE__ */ t("rect", { x: "38", y: "19", width: "85", height: "95", rx: "13", fill: "#fffef7" }),
          /* @__PURE__ */ t("path", { d: "M53 36h40M53 43h26" }),
          /* @__PURE__ */ t("rect", { x: "51", y: "55", width: "58", height: "16", rx: "5", fill: "#f0eefb" }),
          /* @__PURE__ */ t("path", { d: "M59 63h21" }),
          /* @__PURE__ */ t("rect", { x: "51", y: "79", width: "58", height: "21", rx: "7", fill: "var(--th-brand,#B7F59B)" }),
          /* @__PURE__ */ t("path", { d: "m71 89 6 5 11-12" }),
          /* @__PURE__ */ t("path", { d: "M27 46v14M20 53h14" })
        ] });
      case "team":
        return /* @__PURE__ */ h(r, { children: [
          /* @__PURE__ */ t("circle", { cx: "80", cy: "42", r: "18", fill: "#fffef7" }),
          /* @__PURE__ */ t("path", { d: "M47 98c0-51 66-51 66 0Z", fill: "var(--th-brand,#B7F59B)" }),
          /* @__PURE__ */ t("circle", { cx: "38", cy: "60", r: "13", fill: "#ddd6fe" }),
          /* @__PURE__ */ t("path", { d: "M16 104c0-38 44-38 44 0Z", fill: "#fffef7" }),
          /* @__PURE__ */ t("circle", { cx: "122", cy: "60", r: "13", fill: "#f5d89f" }),
          /* @__PURE__ */ t("path", { d: "M100 104c0-38 44-38 44 0Z", fill: "#fffef7" }),
          /* @__PURE__ */ t("path", { d: "M71 44c5 5 12 5 17 0" })
        ] });
      case "security":
        return /* @__PURE__ */ h(r, { children: [
          /* @__PURE__ */ t("path", { d: "m80 20 41 15v28c0 26-20 42-41 51-21-9-41-25-41-51V35Z", fill: "var(--th-brand,#B7F59B)" }),
          /* @__PURE__ */ t("rect", { x: "60", y: "59", width: "40", height: "31", rx: "8", fill: "#fffef7" }),
          /* @__PURE__ */ t("path", { d: "M68 59V47c0-18 24-18 24 0v12" }),
          /* @__PURE__ */ t("circle", { cx: "80", cy: "72", r: "3", fill: "#17251b" }),
          /* @__PURE__ */ t("path", { d: "M80 74v7" })
        ] });
      case "usage":
        return /* @__PURE__ */ h(r, { children: [
          /* @__PURE__ */ t("path", { d: "M25 89a55 55 0 0 1 110 0Z", fill: "#fffef7" }),
          /* @__PURE__ */ t("path", { d: "M39 87a41 41 0 0 1 82 0", fill: "none", stroke: "var(--th-brand,#B7F59B)", strokeWidth: "14" }),
          /* @__PURE__ */ t("path", { d: "m80 86 25-27", strokeWidth: "4" }),
          /* @__PURE__ */ t("circle", { cx: "80", cy: "86", r: "7", fill: "#ddd6fe" }),
          /* @__PURE__ */ t("path", { d: "M44 104h72" }),
          /* @__PURE__ */ t("path", { d: "M80 28v9M29 68l8 4M130 68l-8 4" })
        ] });
      case "reports":
        return /* @__PURE__ */ h(r, { children: [
          /* @__PURE__ */ t("rect", { x: "36", y: "23", width: "86", height: "88", rx: "11", fill: "#fffef7" }),
          /* @__PURE__ */ t("path", { d: "M50 38h26M50 46h46" }),
          /* @__PURE__ */ t("path", { d: "M50 93V59m0 34h57" }),
          /* @__PURE__ */ t("path", { d: "m54 84 15-13 15 8 20-22", fill: "none", stroke: "var(--th-action,#17251b)", strokeWidth: "3" }),
          /* @__PURE__ */ t("circle", { cx: "104", cy: "57", r: "7", fill: "var(--th-brand,#B7F59B)" }),
          /* @__PURE__ */ t("circle", { cx: "121", cy: "96", r: "15", fill: "#ddd6fe" }),
          /* @__PURE__ */ t("path", { d: "m115 96 4 4 8-10" })
        ] });
      default:
        return /* @__PURE__ */ h(r, { children: [
          /* @__PURE__ */ t("path", { d: "M79 91V45" }),
          /* @__PURE__ */ t("path", { d: "M78 68C44 72 39 40 40 34c26-2 41 12 38 34Z", fill: "var(--th-brand,#B7F59B)" }),
          /* @__PURE__ */ t("path", { d: "M80 55c-1-28 16-37 35-34 1 23-12 36-35 34Z", fill: "#ddd6fe" }),
          /* @__PURE__ */ t("path", { d: "M57 88h45l-7 26H64Z", fill: "#fffef7" }),
          /* @__PURE__ */ t("path", { d: "M51 88h57M53 46l26 24m23-36L81 55" }),
          /* @__PURE__ */ t("path", { d: "M123 60v16m-8-8h16" })
        ] });
    }
  };
  return /* @__PURE__ */ h("svg", { width: l, height: l * 0.8, viewBox: "0 0 160 128", className: `th-illustration ${f}`, role: i ? "img" : void 0, "aria-hidden": i ? void 0 : !0, "aria-labelledby": i ? `${e}title` : void 0, xmlns: "http://www.w3.org/2000/svg", children: [
    i && /* @__PURE__ */ t("title", { id: `${e}title`, children: i }),
    /* @__PURE__ */ h("g", { stroke: "#24362A", strokeWidth: "1.8", strokeLinecap: "round", strokeLinejoin: "round", children: [
      a(),
      /* @__PURE__ */ t("path", { d: "m137 39 2-5 2 5 5 2-5 2-2 5-2-5-5-2Z", fill: "#f5d89f", strokeWidth: "1.3" }),
      /* @__PURE__ */ t("path", { d: "M20 29h6m-3-3v6", strokeWidth: "1.3" })
    ] })
  ] });
}
export {
  M as Illustration,
  s as illustrationNames
};
