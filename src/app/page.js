import Header from '@/components/Header';
import ModelViewer from '@/components/ModelViewer';
import ProductDetails from '@/components/ProductDetails';

export default function Home() {
  return (
    <div className="min-h-screen  from-slate-900 to-slate-800 text-white">
      <Header />
      
      <div className="container mx-auto px-4 py-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8">
          
          {/* Left: Model + Instruction (desktop only) */}
          <div className="w-full md:w-1/2 flex flex-col gap-4">
            <ModelViewer />
            <p className="hidden md:block text-slate-400 text-sm text-center md:text-left text-white">
              Drag to rotate the model and see it from every angle. 
              Zoom in to appreciate the details of our premium design.
            </p>
          </div>
          
          {/* Right: Instruction (mobile only) + ProductDetails */}
          <div className="w-full md:w-1/2 flex flex-col gap-4">
            <p className="block md:hidden text-slate-400 text-sm text-center text-white">
              Drag to rotate the model and see it from every angle. 
              Zoom in to appreciate the details of our premium design.
            </p>
            <ProductDetails />
          </div>
        </div>
      </div>
    </div>
  );
}
