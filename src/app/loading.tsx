import Image from "next/image";

export default function Loading() {
  return (
    <div className="flex flex-col justify-center items-center h-screen gap-6 transition-all duration-300">
      {/* Texto animado */}
      <div className="flex items-center">
        <Image
          src="/Logo.png"
          alt="loading image"
          height={300}
          width={300}
          className="animate-pulse"
        />
      </div>
    </div>
  );
}
