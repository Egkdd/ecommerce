interface ParagraphProps {
  children: React.ReactNode;
}

const Paragraph: React.FC<ParagraphProps> = ({ children }) => {
  return (
    <p className="mt-1 text-base sm:text-lg leading-relaxed text-gray-700">
      {children}
    </p>
  );
};

export default Paragraph;
