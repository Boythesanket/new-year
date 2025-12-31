import React from "react";

const Page2 = () => {
  return (
    <div className="relative w-full min-h-screen bg-linear-to-br from-rose-100 via-pink-100 to-purple-100 flex items-center justify-center px-4 overflow-hidden">

      {/* letter card */}
      <div className="relative max-w-lg w-full bg-white/70 backdrop-blur-xl rounded-3xl shadow-2xl p-6 md:p-8 animate-fadeIn">
        
        <p className="text-sm text-pink-600 tracking-widest mb-4 text-center">
          A SMALL LETTER 💌
        </p>

        <div className="text-center space-y-4 text-gray-700 text-base md:text-lg leading-relaxed">
          <p>hey you,</p>

          <p>
            i don’t really know how to write perfect letters,  
            but i just wanted you to know that  
            this year means a lot because you exist in it.
          </p>

          <p>
            i hope this new year is softer on you,  
            kinder to your heart,  
            and filled with little moments that make you smile randomly.
          </p>

          <p>
            thank you for being you.  
            that’s honestly enough.
          </p>

          <p className="pt-2 text-pink-600">
            — always cheering for you 😏
          </p>
        </div>
      </div>

      {/* bottom glow */}
      <div className="absolute -bottom-32 w-[130%] h-64 bg-pink-300/40 blur-3xl rounded-full"></div>

      {/* animations */}
      <style>{`
        @keyframes fadeIn {
          0% {
            opacity: 0;
            transform: scale(0.96);
          }
          100% {
            opacity: 1;
            transform: scale(1);
          }
        }
        .animate-fadeIn {
          animation: fadeIn 1s ease-out forwards;
        }
      `}</style>
    </div>
  );
};

export default Page2;
