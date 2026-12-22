import type { APIRoute } from 'astro';
import sharp from 'sharp';
import { SCENE_IDS, sceneSvg, type SceneId } from '../../lib/art';

/** Dựng ảnh chia sẻ link 1200x630 từ hình minh họa lúc build. */
export const getStaticPaths = () => SCENE_IDS.map((scene) => ({ params: { scene } }));
export const GET: APIRoute = async ({ params }) => {
  const png = await sharp(Buffer.from(sceneSvg(params.scene as SceneId))).png({ palette: true }).toBuffer();
  return new Response(new Uint8Array(png), { headers: { 'Content-Type': 'image/png' } });
};
