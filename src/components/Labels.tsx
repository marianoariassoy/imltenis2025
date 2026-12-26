interface Label {
  name: string;
  value: string;
}

const Labels = ({ labels }: { labels: Label[] }) => {
  return (
    <ul className="flex gap-x-2 justify-center text-secondary flex-wrap w-full max-w-4xl mx-auto text-sm">
      {labels
        .filter((item) => item.value)
        .map((item, index) => (
          <li key={index}>
            <span className="font-semibold">{item.name}:</span> {item.value}
          </li>
        ))}
    </ul>
  );
};

export default Labels;
