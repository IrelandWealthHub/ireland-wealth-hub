import Image from "next/image";

export function HeroBackground() {
  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        backgroundImage: "url('/images/mamore-hero-v2.png')",
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    />
  );
}