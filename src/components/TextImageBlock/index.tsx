interface TextImageBlockProps {
  title: string;
  text: string;
  imageSrc: string;
  reverse?: boolean;
  bgColor: string;
  textColor?: string;
}

const TextImageBlock = ({
  title,
  text,
  imageSrc,
  reverse = false,
  bgColor,
  textColor = "black",
}: TextImageBlockProps) => {
  return (
    <div className="relative mt-6 sm:mt-8 mb-6 sm:mb-8 flex items-center justify-center">
      <div
        className={`flex flex-col ${
          reverse ? "md:flex-row-reverse" : "md:flex-row"
        } items-center justify-between p-4 sm:p-6 md:p-8 rounded-lg w-full gap-4 sm:gap-6`}
        style={{ backgroundColor: bgColor }}
      >
        <div
          className="w-full md:w-1/2 flex flex-col justify-center"
          style={{ color: textColor }}
        >
          <h3 className="text-xl sm:text-2xl font-bold mb-3 sm:mb-4">
            {title}
          </h3>
          <p className="text-base sm:text-lg">{text}</p>
        </div>
        <div className="w-full md:w-1/2 flex justify-center">
          <img
            src={imageSrc}
            alt={title}
            className="w-48 h-48 sm:w-64 sm:h-64 object-cover rounded-full border-4 border-white shadow-lg"
          />
        </div>
      </div>
    </div>
  );
};

export default TextImageBlock;
