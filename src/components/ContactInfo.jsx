import React from 'react';
import { Mail, Linkedin, Phone } from 'lucide-react';

const ContactInfo = () => {
  return (
    <section id="contact-info" className="bg-gradient-to-b from-white to-black text-white relative py-[15px] md:py-[25px]">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10 md:mb-16">
          <div className="inline-block mb-3 px-3 py-1 bg-white text-black rounded-full text-sm font-medium">
            Get In Touch
          </div>
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-black">
            Contact the Community
          </h2>
          <p className="text-gray-700 text-lg max-w-2xl mx-auto">
            Have questions about our community projects, events, or how to get involved? Reach out to us and we'll be happy to help!
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Community General Contact */}
          <div className="bg-white rounded-xl shadow-xl p-6 md:p-8 border border-gray-700 flex flex-col items-center text-center">
            <img 
              src="/lovable-uploads/community-logo.png"
              alt="Community of Helping People Logo"
              className="w-32 h-32 rounded-full mb-4 object-cover bg-gray-100"
            />
            <h3 className="text-xl font-bold text-gray-900">Community of Helping People</h3>
            <p className="text-gray-600 mb-4">Nonprofit Organization</p>
            <div className="flex flex-col space-y-3">
              <a href="mailto:info@communityhelpingpeople.org" className="flex items-center text-gray-700 hover:text-blue-600">
                <Mail className="w-5 h-5 mr-2" />
                info@communityhelpingpeople.org
              </a>
              <a 
                href="https://www.linkedin.com/company/wrldstechnologies/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center text-gray-700 hover:text-blue-600"
              >
                <Linkedin className="w-5 h-5 mr-2" />
                LinkedIn Page
              </a>
              <a href="tel:+46812345678" className="flex items-center text-gray-700 hover:text-blue-600">
                <Phone className="w-5 h-5 mr-2" />
                08-123 45 678
              </a>
            </div>
          </div>

          {/* Community Address & Visit */}
          <div className="bg-white rounded-xl shadow-xl p-6 md:p-8 border border-gray-700 flex flex-col items-center text-center">
            <img 
              src="/lovable-uploads/community-building.jpg"
              alt="Community Center"
              className="w-32 h-32 rounded-full mb-4 object-cover bg-gray-100"
            />
            <h3 className="text-xl font-bold text-gray-900">Visit Us</h3>
            <p className="text-gray-600 mb-4">Our Community Center</p>
            <div className="flex flex-col space-y-3 text-gray-700">
              <span>
                Hornsgatan 110<br />
                117 26, Stockholm, Sweden
              </span>
              <a href="mailto:info@communityhelpingpeople.org" className="flex items-center hover:text-blue-600 mt-2">
                <Mail className="w-5 h-5 mr-2" />
                info@communityhelpingpeople.org
              </a>
              <a href="tel:+46812345678" className="flex items-center hover:text-blue-600">
                <Phone className="w-5 h-5 mr-2" />
                08-123 45 678
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactInfo;
