import photo from "../../assets/images/confirmation.png";

const ConfirmationPage = () => {
  return (
    <div className="flex flex-col items-center justify-center">
      <img
        src={photo}
        alt="Thank you for your order"
        className="w-full max-w-md sm:max-w-lg h-auto rounded-md shadow-md"
      />

      <h2 className="text-2xl sm:text-3xl font-bold text-[#4A4A4A] mt-6 text-center">
        Thank you for your order!
      </h2>

      <p className="text-gray-600 mt-2 text-center text-sm sm:text-base">
        We appreciate your purchase. You will receive a confirmation email
        shortly.
      </p>
    </div>
  );
};

export default ConfirmationPage;
