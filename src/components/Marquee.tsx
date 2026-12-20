import { Marquee } from "@/components/ui/marquee";

const MarqueeComponent = ({ text }: { text: string }) => {
  return <Marquee className=" font-medium">{text}</Marquee>;
};

export default MarqueeComponent;
