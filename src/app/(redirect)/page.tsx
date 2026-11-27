import { RootRedirect } from "./RootRedirect";

/**
 * Static export cannot use server redirects, so `/` forwards on the client:
 * French browsers go to /fr/, everyone else to the default /en/.
 */
export default function RootPage() {
  return (
    <>
      <noscript>
        <meta httpEquiv="refresh" content="0; url=./en/" />
      </noscript>
      <RootRedirect />
      <p className="p-8 text-white">
        <a href="./en/">Solvane Energy</a>
      </p>
    </>
  );
}
