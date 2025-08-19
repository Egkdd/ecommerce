import loader from "../../assets/images/loader.gif";
import Paragraph from "../Paragraph";

const Loader = () => {
  return (
    <div className="flex flex-col items-center justify-center py-8">
      <img src={loader} alt="Loading..." className="w-32 h-32 mb-2" />
      <Paragraph>Loading data...</Paragraph>
    </div>
  );
};

export default Loader;
