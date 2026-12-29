import { Arcade } from "@/lib/icons";

const Whatsapp = () => {
  return (
    <div className="fixed bottom-40 right-4 z-50">
      <a
        href="https://arcade.imltenis.com.ar"
        target="_blank"
        rel="noreferrer"
        className="w-13 h-13 rounded-full 
        text-xl transition-all items-center justify-center hover:scale-105 text-white bg-background flex shadow-lg"
      >
        <Arcade />
      </a>
    </div>
  );
};

export default Whatsapp;
