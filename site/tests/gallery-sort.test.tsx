import { expect, test } from "bun:test";
import { renderToStaticMarkup } from "react-dom/server";
import { GallerySort } from "../src/components/gallery-sort";

test("the sort caption and selected order are part of the same button", async () => {
  const labels = new Map<string, string>();
  const trigger = "button[data-gallery-sort-button]";
  let namedBy: string[] = [];
  let controls = "";
  let menuId = "";

  await new HTMLRewriter()
    .on(trigger, {
      element(element) {
        namedBy = element.getAttribute("aria-labelledby")?.split(" ") ?? [];
        controls = element.getAttribute("aria-controls") ?? "";
      },
    })
    .on(`${trigger} [id="gallery-sort-caption"]`, {
      text(chunk) {
        labels.set("gallery-sort-caption", (labels.get("gallery-sort-caption") ?? "") + chunk.text);
      },
    })
    .on(`${trigger} [data-gallery-sort-label]`, {
      text(chunk) {
        labels.set(
          "gallery-sort-selection",
          (labels.get("gallery-sort-selection") ?? "") + chunk.text,
        );
      },
    })
    .on("[data-gallery-sort-menu][role=listbox][hidden]", {
      element(element) {
        menuId = element.getAttribute("id") ?? "";
      },
    })
    .transform(new Response(renderToStaticMarkup(<GallerySort />)))
    .text();

  expect(namedBy.map((id) => labels.get(id))).toEqual(["Sort by", "Recommended"]);
  expect(controls).toBe("gallery-sort-menu");
  expect(controls).toBe(menuId);
});
