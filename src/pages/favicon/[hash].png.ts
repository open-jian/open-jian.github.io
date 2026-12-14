import type { APIRoute, GetStaticPaths } from "astro";
import { getAvatarFavicon } from "../../utils/avatar-favicon";

export const getStaticPaths = (async () => {
  const { hash, png } = await getAvatarFavicon();
  return [{ params: { hash }, props: { png } }];
}) satisfies GetStaticPaths;

export const GET: APIRoute = ({ props }) =>
  new Response(new Uint8Array(props.png), {
    headers: { "Content-Type": "image/png" },
  });
