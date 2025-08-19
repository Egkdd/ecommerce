import { Link } from "react-router-dom";
import logo from "../../assets/images/logoF.svg";
import SocialIcon from "../SocialIcon";

const socialLinks = [
  {
    href: "https://facebook.com",
    label: "Facebook",
    path: "M22 12c0-5.522-4.477-10-10-10S2 6.478 2 12c0 4.991 3.657 9.128 8.438 9.877v-6.987H7.898v-2.89h2.54V9.845c0-2.507 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562v1.875h2.773l-.443 2.89h-2.33v6.987C18.343 21.128 22 16.991 22 12z",
  },
  {
    href: "https://instagram.com",
    label: "Instagram",
    path: "M7.75 2A5.75 5.75 0 002 7.75v8.5A5.75 5.75 0 007.75 22h8.5A5.75 5.75 0 0022 16.25v-8.5A5.75 5.75 0 0016.25 2h-8.5zM12 7.25a4.75 4.75 0 110 9.5 4.75 4.75 0 010-9.5zm5.5-.75a1.25 1.25 0 11-2.5 0 1.25 1.25 0 012.5 0zM12 9.5a2.5 2.5 0 100 5 2.5 2.5 0 000-5z",
  },
  {
    href: "https://twitter.com",
    label: "Twitter",
    path: "M22.46 6c-.77.35-1.6.58-2.46.69a4.3 4.3 0 001.88-2.37 8.59 8.59 0 01-2.73 1.04 4.28 4.28 0 00-7.29 3.9A12.15 12.15 0 013 4.7a4.28 4.28 0 001.33 5.72 4.24 4.24 0 01-1.94-.54v.05a4.28 4.28 0 003.44 4.2 4.29 4.29 0 01-1.93.07 4.28 4.28 0 003.99 2.97A8.6 8.6 0 012 19.54a12.12 12.12 0 006.57 1.92c7.89 0 12.21-6.54 12.21-12.21 0-.19-.01-.39-.02-.58A8.7 8.7 0 0022.46 6z",
  },
];

const Footer = () => {
  return (
    <footer className="bg-[#555554] text-[#DCDAD7] py-6 px-6 mt-16">
      <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center sm:justify-between gap-6 sm:gap-8 text-center sm:text-left">
        <Link
          to="/"
          className="hidden sm:flex items-center justify-center sm:justify-start"
        >
          <img
            src={logo}
            alt="logo"
            className="h-12 object-contain"
            onError={(e) => console.log("Image load error:", e)}
          />
        </Link>

        <div className="text-lg text-[#F6F5F2]">
          © {new Date().getFullYear()} Vohnyk. All rights reserved.
        </div>

        <div className="flex gap-4 justify-center">
          {socialLinks.map(({ href, label, path }) => (
            <SocialIcon key={label} href={href} label={label}>
              <svg
                className="w-8 h-8 sm:w-10 sm:h-10 fill-current"
                viewBox="0 0 24 24"
              >
                <path d={path} />
              </svg>
            </SocialIcon>
          ))}
        </div>
      </div>
    </footer>
  );
};

export default Footer;
