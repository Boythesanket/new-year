import React from "react";

const Page1 = () => {
  return (
    <div className="relative w-full h-screen overflow-hidden bg-linear-to-br from-pink-200 via-rose-100 to-purple-200 flex items-center justify-center">
      
      {/* floating background emojis */}
      <div className="absolute inset-0 pointer-events-none">
        {Array.from({ length: 25 }).map((_, i) => (
          <span
            key={i}
            className="absolute text-2xl md:text-3xl animate-drift opacity-50"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${100 + Math.random() * 40}%`, // start off-screen
              animationDelay: `${Math.random() * 8}s`,
              animationDuration: `${12 + Math.random() * 1}s`,
            }}
          >
            {["✨", "💖", "🎀", "🌸", "💫"][i % 6]}
          </span>
        ))}
      </div>

      {/* main content */}
      <div className="relative text-center px-6 animate-fadeInUp">
        <h1 className="text-5xl md:text-7xl font-extrabold text-pink-600 drop-shadow-lg">
          Happy New Year
        </h1>

        <p className="mt-4 text-lg md:text-xl text-purple-700 opacity-90">
          new hopes. soft beginnings. cute dreams ✨
        </p>
      </div>

      {/* bottom glow */}
      <div className="absolute -bottom-32 w-[140%] h-64 bg-pink-300/40 blur-3xl rounded-full"></div>

      {/* animations */}
      <style>{`
        @keyframes drift {
          0% {
            transform: translateY(0) translateX(0);
            opacity: 0;
          }
          10% {
            opacity: 0.5;
          }
          100% {
            transform: translateY(-120vh) translateX(40px);
            opacity: 0;
          }
        }
        .animate-drift {
          animation: drift linear infinite;
        }

        @keyframes fadeInUp {
          0% {
            opacity: 0;
            transform: translateY(30px);
          }
          100% {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .animate-fadeInUp {
          animation: fadeInUp 1.2s ease-out forwards;
        }
      `}</style>
    </div>
  );
};

export default Page1;
