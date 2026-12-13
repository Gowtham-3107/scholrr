import fs from "fs";
import path from "path";

export default function HomePage() {
  const htmlPath = path.join(process.cwd(), "src", "data", "home-body.html");
  const bodyHtml = fs.readFileSync(htmlPath, "utf-8");

  return (
    <main
      suppressHydrationWarning
      dangerouslySetInnerHTML={{ __html: bodyHtml }}
    />
  );
}
