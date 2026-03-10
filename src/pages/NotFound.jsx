import { Link } from "react-router-dom";

const NotFound = () => {
  return (
    <div className="min-h-screen bg-[#D3DEEA] flex flex-col items-center justify-between relative overflow-hidden">

     
      <div className="mt-8 text-center">
        <h1 className="text-[9rem] font-extrabold text-[#EDEDED] drop-shadow-[1px_1px_0_#BFC0C0]">
          404
        </h1>
        <h3 className="text-2xl font-black uppercase text-[#BFC0C0] -mt-6">
          page not found
        </h3>
      </div>

    
      <div className="relative w-[250px] h-[250px] -mt-10">

      
        <div className="absolute left-1/4 top-[10%] w-1/2 h-[53%] bg-[#EDEDED] border border-[#BFC0C0] rounded-t-full animate-float">
       
          <div className="relative w-full h-[60%] top-[20%]">
            <div className="absolute w-[13px] h-[13px] bg-[#585959] rounded-full left-[25%] top-[40%]" />
            <div className="absolute w-[13px] h-[13px] bg-[#585959] rounded-full right-[25%] top-[40%]" />
            <div className="absolute w-[10px] h-[10px] border-[3px] border-[#585959] border-t-transparent border-l-transparent rounded-full rotate-45 left-[45%] top-[50%]" />
          </div>
        </div>

 

        
        <div className="absolute w-[30%] h-[7%] bg-[#BFC0C0] left-[35%] top-[80%] rounded-full animate-scale" />
      </div>

      
      <div className="text-center mb-12">
        <p className="text-xs uppercase text-[#585959]">
          Boo, looks like a ghost stole this page!
        </p>

     
        <div className="flex justify-center mt-4 gap-3">
          <Link className="bg-[#EDEDED] px-5 py-3 text-xs uppercase tracking-wide hover:bg-[#BFC0C0] transition" to="/">
            Home
          </Link>
        </div>
      </div>


    
      <style>
        {`
          @keyframes float {
            50% { transform: translateY(15px); }
          }
          @keyframes scale {
            50% { transform: scale(1.1); }
          }
          .animate-float {
            animation: float 2s ease-out infinite;
          }
          .animate-scale {
            animation: scale 2s ease-in-out infinite;
          }
        `}
      </style>
    </div>
  );
};

export default NotFound;