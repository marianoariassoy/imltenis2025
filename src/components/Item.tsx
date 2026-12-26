import Link from "next/link";
import Image from "next/image";

interface Item {
  num?: number;
  image: string;
  title: string;
  link: string;
  active: boolean;
}

const TitleRow = ({ num, image, title, link, active }: Item) => {
  return (
    <div className="flex items-center gap-x-3">
      {num && (
        <div
          className={`font-semibold ${active ? "text-primary" : "text-secondary"}`}
        >
          {num}
        </div>
      )}

      <div className="w-13 h-13 md:w-14 md:h-14 rounded-full overflow-hidden bg-white/10">
        {image ? (
          <Link href={link}>
            <Image
              src={image}
              alt={title}
              width={56}
              height={56}
              className="w-full h-full object-cover hover:opacity-70 transition-opacity"
            />
          </Link>
        ) : null}
      </div>
      <Link
        href={link}
        className="hover:text-primary text-nowrap font-semibold pr-2"
      >
        {title}
      </Link>
    </div>
  );
};

export default TitleRow;
