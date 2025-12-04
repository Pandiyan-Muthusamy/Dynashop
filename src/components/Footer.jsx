const Footer = () => {
  return (
    <footer className="bg-black text-white py-6 w-full">
      <div className="max-w-7xl mx-auto px-6 text-center">
        <h2 className="text-lg font-semibold tracking-wide">
          E-Commerce Application
        </h2>
        <p className="text-sm mt-2 opacity-80">
          © {new Date().getFullYear()} All Rights Reserved.
        </p>

        <div className="mt-4 flex flex-col sm:flex-row sm:justify-center sm:items-center gap-2 sm:gap-4 text-gray-300">
          <button className="hover:text-white transition underline text-sm">
            Privacy Policy
          </button>
          <span className="hidden sm:inline">|</span>

          <button className="hover:text-white transition underline text-sm">
            Terms & Conditions
          </button>
          <span className="hidden sm:inline">|</span>

          <button className="hover:text-white transition underline text-sm">
            Contact Us
          </button>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
