const NeonBackground = ({children}) => {
  return (
    <div className="relative min-h-screen overflow-hidden bg-[#0b0b0f]">
      <div className="pointer-events-none absolute -top-[-20%] -left-[-15%] h-[150px] sm:h-[250px] w-[150px] sm:w-[250px] rounded-full bg-purple-300/90 backdrop-blur-[60px] blur-[3px] border border-purple-400/20 shadow-[0_0_300px_30px_rgba(168,85,247,0.4),inset_0_0_20px_10px_rgba(168,85,247,0.2)]" />
      <div className="pointer-events-none absolute bottom-[10%] right-[15%] h-[150px] sm:h-[250px] w-[150px] sm:w-[250px] rounded-full bg-cyan-400/90 backdrop-blur-[50px] blur-[3px] border border-cyan-900/90 shadow-[0_0_300px_30px_rgba(6,182,212,0.3),inset_0_0_30px_15px_rgba(6,182,212,0.2)]" />
    
    <div className="relative z-10">
      {children}
    </div>
    </div>
  );
}

export default NeonBackground;