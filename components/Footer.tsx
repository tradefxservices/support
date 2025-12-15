import Link from "next/link";
import Image from "next/image";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gray-50 border-t border-gray-200">
      <div className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="space-y-4">
            <Image
              src="https://i.ibb.co/DD1LBZdB/Untitled-design-4.png"
              alt="New TradeFx Services"
              width={120}
              height={32}
              className="h-8 w-auto"
            />
            <p className="text-sm text-gray-500">
              New Trade Fx Services was founded by a group of professional traders with a shared vision of improving the online trading environment. Frustrated with high costs, slow executions, and poor client service, we set out to deliver cutting-edge technology to traders worldwide.
            </p>
          </div>
        </div>
        <div className="mt-8 border-t border-gray-200 pt-8 flex flex-col md:flex-row justify-between items-center text-sm text-gray-500">
          <p>&copy; {currentYear} New TradeFx Services. All rights reserved.</p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <a href="https://tradefxservices.com/privacy-policy" className="hover:text-gray-900" target="_blank" rel="noopener noreferrer">
              Privacy Policy
            </a>
            <a href="https://tradefxservices.com/terms-condition" className="hover:text-gray-900" target="_blank" rel="noopener noreferrer">
              Terms of Service
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;