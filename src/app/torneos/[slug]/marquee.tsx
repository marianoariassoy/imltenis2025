import Marquee from "@/components/Marquee";

const MarqueeComponent = async ({
  id_tournament,
}: {
  id_tournament: string;
}) => {
  const response = await fetch(
    `${process.env.NEXT_PUBLIC_API_URL}/tournament/${id_tournament}/info`,
  );
  const data = await response.json();
  if (!data) return null;

  return (
    <div className="border rounded-xl border-primary text-sm text-primary px-4 py-1 -mt-1">
      <Marquee text={data.text} />
    </div>
  );
};

export default MarqueeComponent;
