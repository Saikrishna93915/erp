import { StrictMode } from "react";
import { renderToPipeableStream } from "react-dom/server";
import { StaticRouter } from "react-router-dom/server";
import { Writable } from "node:stream";
import App from "./App";
import { prerenderedSchemas } from "./lib/seo";

/** Renders one route to complete HTML. Used only by scripts/prerender-seo.mjs, one route at a time. */
export function render(url: string): Promise<{ html: string; schemas: string[] }> {
  prerenderedSchemas.clear();
  return new Promise((resolve, reject) => {
    const chunks: Buffer[] = [];
    const sink = new Writable({
      write(chunk, _encoding, done) {
        chunks.push(Buffer.from(chunk));
        done();
      },
      final(done) {
        resolve({
          html: Buffer.concat(chunks).toString("utf8"),
          schemas: [...prerenderedSchemas],
        });
        done();
      },
    });
    const { pipe } = renderToPipeableStream(
      <StrictMode>
        <StaticRouter location={url}>
          <App />
        </StaticRouter>
      </StrictMode>,
      {
        // Wait for lazy pages so the file holds the page, not the loading spinner.
        onAllReady: () => pipe(sink),
        onError: reject,
      },
    );
  });
}
