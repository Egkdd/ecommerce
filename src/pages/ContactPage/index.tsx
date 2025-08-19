import Paragraph from "../../components/Paragraph";
import photo from "../../assets/images/contact.jpg";

const ContactPage = () => {
  return (
    <section className="mt-8">
      <div className="w-full max-w-6xl mx-auto px-4 sm:px-6 md:px-8">
        <h2 className="text-5xl sm:text-4xl font-semibold text-[#4A4A4A] text-center mb-8">
          Contact Us
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
          <div className="space-y-6 text-[#4A4A4A]">
            <div>
              <h2 className="text-base sm:text-lg md:text-xl font-semibold flex items-center gap-2">
                <span role="img" aria-label="house">
                  🏠
                </span>{" "}
                Address
              </h2>
              <Paragraph>
                12 Sichovykh Striltsiv Street, Office 527 Kyiv, 04053, Ukraine
              </Paragraph>
            </div>

            <div>
              <h2 className="text-base sm:text-lg md:text-xl font-semibold flex items-center gap-2">
                <span role="img" aria-label="phone">
                  📞
                </span>{" "}
                Get in Touch
              </h2>
              <Paragraph>{`+0 (800) 632 5234`}</Paragraph>
              <Paragraph>{`vohnyk@gmail.com`}</Paragraph>
            </div>

            <div>
              <h2 className="text-base sm:text-lg md:text-xl font-semibold flex items-center gap-2">
                <span role="img" aria-label="calendar">
                  📅
                </span>{" "}
                Hours
              </h2>
              <ul className="mt-1 text-base sm:text-lg leading-relaxed text-gray-700 space-y-1">
                <li>Mon to Fri: 7:30 am – 1:00 am</li>
                <li>Sat: 9:00 am – 1:00 am</li>
                <li>Sun: 9:00 am – 11:30 pm</li>
              </ul>
            </div>
          </div>

          <div className="w-full overflow-hidden rounded-lg shadow-md">
            <img
              src={photo}
              alt="Interior"
              className="w-full h-auto object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactPage;
