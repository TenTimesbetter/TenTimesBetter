const Hero = () => {
  return (
    <section
      id="home"
      className="mt-13 w-[95%] mx-auto flex flex-col gap-4 pt-10 sm:grid sm:grid-cols-3 sm:gap-6"
    >
   
      <div className="sm:col-span-2 h-[20rem] t p-6 sm:p-8 lg:p-10 rounded-[2rem] bg-white/5 border border-white/10 backdrop-blur-xl flex flex-col justify-center md:justify-end">
        <span className="text-green-400 text-[17px] font-mono mb-2">
          Available for work
        </span>

        <h1 className="text-3xl sm:text-4xl lg:text-7xl font-bold tracking-tighter leading-tight mb-4">
          AKINTADE AYOBAMI OLUWAGBENGA
        </h1>

        <div className="flex flex-col sm:flex-row sm:items-center gap-3">
          <div className="h-1.5 w-full sm:w-32 bg-white/10 rounded-full overflow-hidden">
            <div className="h-full w-full bg-green-400 shadow-[0_0_15px_#4ade80]" />
          </div>

          <span className="text-[10px] sm:text-xs text-gray-400 uppercase tracking-widest font-medium">
            Lighthouse Score: 100/100
          </span>
        </div>
      </div>

      <div className="md:col-span-1 p-5 sm:p-6 lg:p-8 rounded-[2rem] bg-white/5 border border-white/10 backdrop-blur-xl">
        <h3 className="text-xs sm:text-sm font-semibold mb-4 uppercase tracking-widest text-gray-500">
          Tech Stack
        </h3>

        <div className="flex flex-wrap gap-2">
          <span className="px-3 py-1.5 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 text-xs font-bold">
            Next.js
          </span>
          <span className="px-3 py-1.5 rounded-full bg-purple-500/10 border border-purple-500/20 text-purple-400 text-xs font-bold">
            React
          </span>
          <span className="px-3 py-1.5 rounded-full bg-orange-500/10 border border-orange-500/20 text-orange-400 text-xs font-bold">
            Tailwind
          </span>
        </div>
      </div>
    </section>
  );
};

export default Hero;