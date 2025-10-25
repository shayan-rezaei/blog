const TextPreview = ({
  text,
  words = 20,
}: {
  text: string;
  words?: number;
}) => {
  const preview = text.split(" ").slice(0, words).join(" ") + " ...";
  return <p>{preview}</p>;
};

export default TextPreview;
