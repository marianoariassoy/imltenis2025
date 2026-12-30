import Link from "next/link";
import { Robot } from "@/lib/icons";

const Whatsapp = () => {
  return (
    <div className="fixed bottom-24 right-4 z-50">
      <Link
        href="/chatiml"
        className="w-13 h-13 rounded-full 
         transition-all items-center justify-center hover:scale-105 text-white bg-background flex shadow-lg"
      >
        <Robot />
      </Link>
    </div>
  );
};

export default Whatsapp;
