import React from "react";

const Page3 = () => {
  return (
    <div className="relative w-full h-screen bg-linear-to-br from-purple-200 via-pink-200 to-rose-200 flex items-center justify-center overflow-hidden">

      {/* main card */}
      <div className="relative bg-white/65 backdrop-blur-xl rounded-3xl shadow-2xl px-8 py-10 max-w-md text-center animate-popIn">
        
        <h1 className="text-4xl md:text-5xl font-bold text-purple-700 mb-4">
          anyway 😏
        </h1>

        <p className="text-gray-700 text-base md:text-lg leading-relaxed space-y-3">
          <span className="block">
            this is the part where i act like  
            i didn’t really want to make this.
          </span>

          <span className="block">
            like yeah okay,  
            it’s just a new year wish, whatever.
          </span>

          <span className="block">
            totally not staying up late  
            designing cute pages or anything.
          </span>

          <span className="block text-purple-600 pt-2">
            enjoy it. or don’t. 😌
          </span>
        </p>

        <div className="mt-6 text-3xl animate-wiggle">😏</div>
      </div>

      {/* soft bottom glow */}
      <div className="absolute -bottom-28 w-[140%] h-60 bg-purple-300/40 blur-3xl rounded-full"></div>

      {/* animations */}
      <style>{`
        @keyframes popIn {
          0% {
            opacity: 0;
            transform: scale(0.85);
          }
          100% {
            opacity: 1;
            transform: scale(1);
          }
        }
        .animate-popIn {
          animation: popIn 0.9s ease-out forwards;
        }

        @keyframes wiggle {
          0%, 100% { transform: rotate(0deg); }
          25% { transform: rotate(5deg); }
          75% { transform: rotate(-5deg); }
        }
        .animate-wiggle {
          animation: wiggle 2s ease-in-out infinite;
        }
      `}</style>
    </div>
  );
};

export default Page3;
