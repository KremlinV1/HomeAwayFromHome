import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Shield, Eye, Lock, FileText } from 'lucide-react';

const PrivacyPolicy = () => {
  // Policy sections
  const sections = [
    {
      id: "information-we-collect",
      title: "Information We Collect",
      content: `
        <p className="mb-4">
          We collect several types of information from and about users of our platform, including:
        </p>
        <ul className="list-disc pl-5 space-y-2 mb-4">
          <li>Personal information you provide to us when you register, such as your name, email address, phone number, date of birth, payment information, and government identification.</li>
          <li>Information about your property or accommodation when you become a host.</li>
          <li>Your preferences and travel history when you use our services.</li>
          <li>Technical information, including your IP address, browser type, operating system, and device information.</li>
          <li>Usage data about how you interact with our platform, including pages visited, features used, and time spent.</li>
        </ul>
        <p>
          We collect this information when you directly provide it to us, automatically as you navigate our platform, and from third parties such as business partners and identity verification services.
        </p>
      `
    },
    {
      id: "how-we-use-information",
      title: "How We Use Your Information",
      content: `
        <p className="mb-4">
          We use the information we collect for various purposes, including:
        </p>
        <ul className="list-disc pl-5 space-y-2 mb-4">
          <li>Providing and improving our services, including processing transactions and reservations.</li>
          <li>Personalizing your experience on our platform.</li>
          <li>Communicating with you about your account, bookings, and updates to our services.</li>
          <li>Verifying your identity and preventing fraud.</li>
          <li>Analyzing usage patterns to improve our platform and develop new features.</li>
          <li>Marketing our services and sending promotional communications (with your consent where required).</li>
          <li>Complying with legal obligations and enforcing our policies.</li>
        </ul>
        <p>
          We process your information based on contract necessity, legitimate interests, legal obligations, and with your consent where applicable.
        </p>
      `
    },
    {
      id: "information-sharing",
      title: "Information Sharing and Disclosure",
      content: `
        <p className="mb-4">
          We may share your information with:
        </p>
        <ul className="list-disc pl-5 space-y-2 mb-4">
          <li>Hosts and guests to facilitate bookings and communication between parties.</li>
          <li>Service providers who perform functions on our behalf, such as payment processing, customer support, and data analysis.</li>
          <li>Business partners with whom we offer co-branded services or joint marketing promotions.</li>
          <li>Legal authorities when required by law or to protect our rights and safety.</li>
          <li>Affiliated companies within our corporate family.</li>
        </ul>
        <p className="mb-4">
          We do not sell your personal information to third parties for their own marketing purposes without your explicit consent.
        </p>
        <p>
          In the event of a merger, acquisition, or sale of assets, your information may be transferred as part of the transaction. We will notify you if such a transfer occurs and outline any choices you may have.
        </p>
      `
    },
    {
      id: "your-choices",
      title: "Your Choices and Rights",
      content: `
        <p className="mb-4">
          Depending on your location, you may have certain rights regarding your personal information, including:
        </p>
        <ul className="list-disc pl-5 space-y-2 mb-4">
          <li>Accessing, correcting, or deleting your personal information.</li>
          <li>Restricting or objecting to certain processing activities.</li>
          <li>Requesting data portability.</li>
          <li>Withdrawing consent for processing based on consent.</li>
          <li>Lodging a complaint with a supervisory authority.</li>
        </ul>
        <p className="mb-4">
          You can manage many of your privacy preferences through your account settings. For additional assistance with privacy requests, please contact our Privacy Team at privacy@stayhub.com.
        </p>
        <p>
          Please note that some information may be retained for legal, security, or business purposes even after you request deletion.
        </p>
      `
    },
    {
      id: "security",
      title: "Data Security",
      content: `
        <p className="mb-4">
          We implement appropriate technical and organizational measures to protect your personal information against unauthorized access, alteration, disclosure, or destruction.
        </p>
        <p className="mb-4">
          These security measures include:
        </p>
        <ul className="list-disc pl-5 space-y-2 mb-4">
          <li>Encryption of sensitive information.</li>
          <li>Regular security assessments and testing.</li>
          <li>Access controls and authentication measures.</li>
          <li>Security training for employees.</li>
          <li>Incident response procedures.</li>
        </ul>
        <p>
          While we strive to protect your personal information, no method of transmission over the internet or electronic storage is 100% secure. We cannot guarantee absolute security, but we continuously work to enhance our security practices.
        </p>
      `
    },
    {
      id: "international-transfers",
      title: "International Data Transfers",
      content: `
        <p className="mb-4">
          StayHub operates globally, which means your information may be transferred to, stored, and processed in countries other than your country of residence. These countries may have data protection laws different from those in your country.
        </p>
        <p className="mb-4">
          When we transfer your information across borders, we take appropriate safeguards to ensure that your information receives adequate protection, including:
        </p>
        <ul className="list-disc pl-5 space-y-2 mb-4">
          <li>Using standard contractual clauses approved by relevant authorities.</li>
          <li>Implementing binding corporate rules for transfers within our corporate group.</li>
          <li>Relying on adequacy decisions where applicable.</li>
          <li>Obtaining your consent for certain transfers.</li>
        </ul>
        <p>
          By using our services, you acknowledge that your information may be transferred to our facilities and to third parties with whom we share it as described in this Privacy Policy.
        </p>
      `
    },
    {
      id: "children-privacy",
      title: "Children's Privacy",
      content: `
        <p className="mb-4">
          Our services are not directed to individuals under the age of 18. We do not knowingly collect personal information from children. If you are a parent or guardian and believe that your child has provided us with personal information, please contact us so that we can delete such information.
        </p>
        <p>
          If we learn that we have collected personal information from a child without parental consent, we will take steps to delete that information as quickly as possible.
        </p>
      `
    },
    {
      id: "changes",
      title: "Changes to This Policy",
      content: `
        <p className="mb-4">
          We may update this Privacy Policy from time to time to reflect changes in our practices or legal requirements. We will notify you of any material changes by posting the updated policy on our website and, where appropriate, sending you a notification.
        </p>
        <p className="mb-4">
          The date at the top of this policy indicates when it was last updated. We encourage you to review this policy periodically to stay informed about how we protect your information.
        </p>
        <p>
          Your continued use of our services after any changes to this Privacy Policy constitutes your acceptance of the revised policy.
        </p>
      `
    },
    {
      id: "contact",
      title: "Contact Us",
      content: `
        <p className="mb-4">
          If you have any questions, concerns, or requests regarding this Privacy Policy or our privacy practices, please contact us at:
        </p>
        <p className="mb-4">
          <strong>Email:</strong> privacy@stayhub.com
        </p>
        <p className="mb-4">
          <strong>Postal Address:</strong><br />
          StayHub Privacy Office<br />
          123 Main Street<br />
          San Francisco, CA 94105<br />
          United States
        </p>
        <p>
          For data subjects in the European Economic Area, we have appointed a data protection officer who can be reached at dpo@stayhub.com.
        </p>
      `
    }
  ];

  return (
    <div className="bg-white min-h-screen">
      {/* Header */}
      <div className="bg-theme-primary text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center mb-6">
            <Link to="/" className="flex items-center text-white hover:text-gray-200">
              <ArrowLeft size={18} className="mr-2" />
              Back to Home
            </Link>
          </div>
          <h1 className="text-4xl font-bold mb-4">Privacy Policy</h1>
          <p className="text-xl max-w-3xl">
            Last updated: July 18, 2025
          </p>
        </div>
      </div>
      
      {/* Main content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Sidebar - Table of contents */}
          <div className="lg:col-span-1">
            <div className="bg-gray-50 rounded-lg p-6 sticky top-8">
              <h2 className="font-semibold text-xl mb-4 flex items-center">
                <FileText size={18} className="mr-2" />
                Table of Contents
              </h2>
              <nav className="space-y-1">
                {sections.map((section) => (
                  <a
                    key={section.id}
                    href={`#${section.id}`}
                    className="block py-2 px-3 text-gray-700 hover:bg-gray-100 hover:text-theme-primary rounded-md transition-colors"
                  >
                    {section.title}
                  </a>
                ))}
              </nav>
              <div className="mt-6 pt-6 border-t">
                <h3 className="font-medium mb-2">Need Help?</h3>
                <a href="#contact" className="text-theme-primary hover:underline flex items-center">
                  <Shield size={16} className="mr-2" />
                  Contact Privacy Team
                </a>
              </div>
            </div>
          </div>
          
          {/* Main content */}
          <div className="lg:col-span-3">
            <div className="prose max-w-none">
              <p className="text-lg mb-8">
                At StayHub, we value your privacy and are committed to protecting your personal information. 
                This Privacy Policy explains how we collect, use, disclose, and safeguard your information 
                when you use our platform, applications, and services.
              </p>
              
              <p className="mb-8">
                By accessing or using our services, you agree to the terms of this Privacy Policy. 
                If you do not agree with our policies and practices, please do not use our services.
              </p>
              
              {/* Privacy sections */}
              {sections.map((section) => (
                <section key={section.id} id={section.id} className="mb-12 scroll-mt-24">
                  <div className="flex items-center mb-4">
                    <div className="mr-3">
                      {section.id === "information-we-collect" ? <Eye size={24} className="text-theme-primary" /> :
                       section.id === "security" ? <Lock size={24} className="text-theme-primary" /> :
                       section.id === "your-choices" ? <Shield size={24} className="text-theme-primary" /> :
                       <div className="w-6" />}
                    </div>
                    <h2 className="text-2xl font-bold">{section.title}</h2>
                  </div>
                  <div dangerouslySetInnerHTML={{ __html: section.content }} />
                </section>
              ))}
              
              {/* Acceptance */}
              <div className="bg-gray-50 p-6 rounded-lg mt-12">
                <h3 className="text-xl font-semibold mb-4">Your Acceptance of These Terms</h3>
                <p>
                  By using our services, you acknowledge that you have read and understood this Privacy Policy. 
                  If you do not agree with this policy, please discontinue using our services immediately.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      {/* Related resources */}
      <div className="bg-gray-50 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold mb-8 text-center">Related Resources</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <a href="#terms" className="bg-white p-6 rounded-lg shadow-sm hover:shadow-md transition-shadow">
              <h3 className="text-lg font-semibold mb-2">Terms of Service</h3>
              <p className="text-gray-600">
                Review our rules, guidelines, and policies for using StayHub's services.
              </p>
            </a>
            <a href="#cookie-policy" className="bg-white p-6 rounded-lg shadow-sm hover:shadow-md transition-shadow">
              <h3 className="text-lg font-semibold mb-2">Cookie Policy</h3>
              <p className="text-gray-600">
                Learn about how we use cookies and similar technologies.
              </p>
            </a>
            <a href="#help-center" className="bg-white p-6 rounded-lg shadow-sm hover:shadow-md transition-shadow">
              <h3 className="text-lg font-semibold mb-2">Privacy Help Center</h3>
              <p className="text-gray-600">
                Find answers to common privacy questions and manage your settings.
              </p>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PrivacyPolicy;
