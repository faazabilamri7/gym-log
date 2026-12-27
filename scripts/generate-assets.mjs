import sharp from "sharp";

await sharp("src/assets/og.svg").png().toFile("public/og.png");
await sharp("public/favicon.svg").resize(180, 180).png().toFile("public/apple-touch-icon.png");
console.log("assets ok");
