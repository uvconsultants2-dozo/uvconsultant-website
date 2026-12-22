/** Maps /images/name.webp to the resized copies made by `npm run images`. */
export default function imageLoader({ src, width }: { src: string; width: number; quality?: number }) {
  return src.replace(/\.webp$/, `-${width}.webp`);
}
