import type { APIRoute, GetStaticPaths } from "astro";
import { docsLlms } from "@/lib/source";

/** llms.txt, llms-full.txt and the per-page .md/.txt files. */
export const getStaticPaths = (async () =>
  (await docsLlms.files()).map((file) => ({
    params: { file: file.replace(/^\//, "") },
  }))) satisfies GetStaticPaths;

export const GET: APIRoute = async ({ params }) => {
  const response = await docsLlms.serve(`/${params.file}`);
  if (!response) return new Response(null, { status: 404 });

  const contentType = response.headers.get("content-type");
  if (!contentType?.startsWith("text/") || contentType.includes("charset=")) return response;

  const headers = new Headers(response.headers);
  headers.set("content-type", `${contentType}; charset=utf-8`);
  return new Response(response.body, {
    status: response.status,
    statusText: response.statusText,
    headers,
  });
};
