import Image from "next/image";

export default function Home() {
 return (
    <div className="relative w-full h-screen overflow-hidden">
      <Image
        src="/images/home/slider-furniture-4.jpg"
        alt="Made Royale"
        fill
        priority
        className="object-cover"
      />
      <div className="absolute inset-0 bg-black/40" />
      <div className="absolute inset-0 flex items-center justify-center px-6">
        <div className="bg-black/15 backdrop-blur-[4px] border border-white/10 rounded-2xl px-8 py-10 sm:px-14 sm:py-12 max-w-3xl text-center shadow-xl">
          <h1 className="text-5xl sm:text-7xl font-light tracking-[0.15em] text-white mb-4">
            MADE ROYALE
          </h1>
          <div className="w-24 h-px bg-white/40 mx-auto mb-6" />
          <p className="text-lg sm:text-xl text-white/85 leading-relaxed max-w-2xl mx-auto">
            Crafted for those who appreciate timeless design, exceptional
            quality, and understated luxury. Made Royale brings together
            sophisticated furniture, elegant interiors, and premium
            craftsmanship to create spaces that inspire comfort, beauty, and
            distinction.
          </p>

          <p className="mt-8 text-sm sm:text-base uppercase tracking-[0.4em] text-white/70">
            Launching Soon..
          </p>
        </div>
      </div>
    </div>
  );
}
