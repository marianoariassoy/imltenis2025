import Title from "@/components/Title";
import Link from "next/link";
import { Tournament } from "@/types";
import { Container } from "@/components/Container";

export const metadata = {
  title: "Torneos anteriores",
};

const page = async () => {
  const response = await fetch(
    process.env.NEXT_PUBLIC_API_URL + "/tournaments",
    {
      cache: "no-store",
    },
  );
  const data = (await response.json()) as Tournament[];

  return (
    <Container>
      <Title
        title={`Torneos Anteriores (${data.length})`}
        subtitle="Desde 2023"
      />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 font-medium mx-auto mt-4">
        {data &&
          data
            .filter((item) => item.season !== 9)
            .map((item) => (
              <Link
                key={item.id}
                href={`/torneos/${item.slug}`}
                className="hover:text-primary"
              >
                {item.name} {item.season_name}
              </Link>
            ))}
      </div>
    </Container>
  );
};

export default page;
