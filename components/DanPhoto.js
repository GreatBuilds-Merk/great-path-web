// Server component. Shows Dan's photo only if /public/brand/dan.jpg exists, so
// the site never ships a placeholder. Drop the file in and redeploy.
import fs from "fs";
import path from "path";

export function hasDanPhoto() {
  try {
    return fs.existsSync(path.join(process.cwd(), "public", "brand", "dan.jpg"));
  } catch {
    return false;
  }
}

export default function DanPhoto({ size = 380, round = false }) {
  if (!hasDanPhoto()) return null;
  return (
    <img
      src="/brand/dan.jpg"
      alt="Dan Merkel, founder of Great Path Advisors"
      width={size}
      height={size}
      style={{
        width: "100%",
        maxWidth: size,
        height: "auto",
        aspectRatio: "1 / 1",
        objectFit: "cover",
        borderRadius: round ? "50%" : "var(--radius)",
        boxShadow: "var(--shadow-lg)",
        border: "3px solid rgba(199,166,90,.6)",
      }}
    />
  );
}
