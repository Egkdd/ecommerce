import { Outlet } from "react-router-dom";
import Header from "../Header";
import Footer from "../Footer";

const Layout = () => {
  return (
    <div className="flex flex-col min-h-screen bg-[#F6F5F2] text-[#243642]">
      <Header />
      <main className="flex-grow max-w-7xl mx-auto w-full px-4 pb-8 pt-16">
        <div className="flex flex-col  w-full">
          <Outlet />
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default Layout;
