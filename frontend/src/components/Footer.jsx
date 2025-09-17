import React from "react";
import { FaFacebookF, FaTwitter, FaInstagram, FaLinkedinIn } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="bg-gray-800 text-gray-200 pt-10 relative">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-5 gap-8">
        {/* Logo & Contact */}
        <div>
          <img src="/src/assets/gda_logo.png" alt="GDA Logo" className="w-40 mb-4" />
          <h3 className="font-bold text-lg mb-2">Gorakhpur Development Authority</h3>
          <p className="text-sm mb-2">
            P9JJ+GV9, Deoria Bypass Rd, Rail Vihar Colony, <br />
            Phase 3rd, Taramandal Gorakhpur, Uttar Pradesh 273010
          </p>
          <p className="flex items-center gap-2 text-sm mb-1">
            <span>📞</span> 0551-2230127, 2230128, 2230129, 2230130
          </p>
          <p className="flex items-center gap-2 text-sm">
            <span>✉️</span> gda_gorakhpur@rediffmail.com, gdagorakhpur@gmail.com
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h4 className="font-semibold text-lg mb-2">QUICK LINKS</h4>
          <ul className="space-y-1 text-sm">
            <li>PhotoGallery</li>
            <li>Land Acquisition</li>
            <li>Online Property Registration</li>
            <li>Seema Vistar MAP</li>
            <li>Un-Authorised Colonies</li>
            <li>Wait Land MAP</li>
            <li>Wait Land GEO</li>
            <li>Allotment/Cancellation/Refund Process</li>
          </ul>
        </div>

        {/* Related Links */}
        <div>
          <h4 className="font-semibold text-lg mb-2">RELATED LINKS</h4>
          <ul className="space-y-1 text-sm">
            <li>Urban Planning and Development Act 1973</li>
            <li>Apartment Ownership Act, 2010</li>
            <li>Land Acquisition Act 1894</li>
            <li>Real Estate Regulatory Act, 2016</li>
            <li>Real Estate Regulatory Act, 2016 Vol-2</li>
            <li>Model Building Bye-laws 2016</li>
            <li>Compounding Bylaws</li>
          </ul>
        </div>

        {/* Other Links */}
        <div>
          <h4 className="font-semibold text-lg mb-2">OTHER LINKS</h4>
          <ul className="space-y-1 text-sm">
            <li>Lake Queen</li>
            <li>E-Tender Website Link</li>
            <li>Awas Bandhu Website Link</li>
            <li>UPAVP Website Link</li>
            <li>RERA Website Link</li>
            <li>UP Website Link</li>
            <li>Submit Your Map Online</li>
          </ul>
        </div>

        {/* Policies */}
        <div>
          <h4 className="font-semibold text-lg mb-2">POLICIES</h4>
          <ul className="space-y-1 text-sm">
            <li>Terms & Conditions</li>
            <li>Privacy Policy</li>
            <li>Copyright Policy</li>
            <li>Hyperlinking Policy</li>
            <li>Disclaimer</li>
            <li>Help</li>
          </ul>

          {/* Social Links */}
          <div className="flex mt-4 gap-4 text-white text-xl">
            <a href="#" aria-label="Facebook"><FaFacebookF /></a>
            <a href="#" aria-label="Twitter"><FaTwitter /></a>
            <a href="#" aria-label="Instagram"><FaInstagram /></a>
            <a href="#" aria-label="LinkedIn"><FaLinkedinIn /></a>
          </div>
        </div>
      </div>

      {/* Bottom Text */}
      <div className="border-t border-gray-700 mt-10 pt-4 pb-6 text-sm text-gray-400 text-center justify-center">
        <p>
          This is the official Website of Gorakhpur Development Authority, India. Contents on this website
          are published and managed by Gorakhpur Development Authority, India. 
        </p>
        <p>
            For any query regarding this
          website, please contact the "Web Information Manager."
        </p>
        <p className="mt-2">
          Visitors' No. : <span className="font-mono">000798856</span> | Powered by Synapse
        </p>
        <p className="mt-1">Last Updated On : Wednesday, 06, March 2024 | 06:03 PM</p>
      </div>
    </footer>
  );
};

export default Footer;
