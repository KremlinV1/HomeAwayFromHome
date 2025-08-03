import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Calendar, AlertCircle, CreditCard, HelpCircle } from 'lucide-react';

const CancellationOptions = () => {
  // Cancellation policies
  const cancellationPolicies = [
    {
      title: "Flexible",
      description: "Full refund if cancelled at least 24 hours before check-in. Partial refund for early departure.",
      details: [
        "Full refund if cancelled 24 hours before check-in time",
        "If cancelled less than 24 hours before check-in, the first night is non-refundable",
        "If you arrive and decide to leave early, the remaining nights are 100% refunded"
      ],
      color: "bg-green-50 border-green-200",
      iconColor: "text-green-600"
    },
    {
      title: "Moderate",
      description: "Full refund if cancelled 5 days before check-in. Partial refund for cancellations up to 24 hours before.",
      details: [
        "Full refund if cancelled 5 full days before check-in time",
        "50% refund if cancelled less than 5 days but at least 24 hours before check-in",
        "No refund if cancelled less than 24 hours before check-in"
      ],
      color: "bg-blue-50 border-blue-200",
      iconColor: "text-blue-600"
    },
    {
      title: "Strict",
      description: "50% refund if cancelled at least 7 days before check-in. No refund afterwards.",
      details: [
        "50% refund if cancelled 7 full days before check-in time",
        "No refund if cancelled less than 7 days before check-in",
        "No refund for early departure"
      ],
      color: "bg-amber-50 border-amber-200",
      iconColor: "text-amber-600"
    },
    {
      title: "Non-refundable",
      description: "Special rate with no refunds for cancellations. Travel insurance recommended.",
      details: [
        "No refund under any circumstances",
        "Often comes with a discounted rate compared to regular bookings",
        "We strongly recommend purchasing travel insurance for these bookings"
      ],
      color: "bg-red-50 border-red-200",
      iconColor: "text-red-600"
    }
  ];

  // FAQ items
  const faqs = [
    {
      question: "How do I cancel my reservation?",
      answer: "You can cancel your reservation by going to your Trips page, selecting the booking you wish to cancel, and clicking the 'Cancel reservation' button. Follow the prompts to complete the cancellation."
    },
    {
      question: "When will I receive my refund?",
      answer: "Once a cancellation is processed, refunds typically take 5-7 business days to appear on your payment method, depending on your bank or credit card processing times."
    },
    {
      question: "Can I get a full refund if I need to cancel because of COVID-19?",
      answer: "We have special COVID-19 extenuating circumstances policies. Please check our COVID-19 policy page for the most up-to-date information regarding refunds for pandemic-related cancellations."
    },
    {
      question: "What if I need to cancel for an emergency?",
      answer: "For situations involving serious illness, death in the family, natural disasters, or other extenuating circumstances, please contact our support team to discuss your options under our Extenuating Circumstances Policy."
    },
    {
      question: "Can hosts cancel my reservation?",
      answer: "Hosts can cancel reservations, but they face penalties for doing so, including fees and blocked calendar dates. If a host cancels your reservation, you'll receive a full refund and we'll help you find a new place to stay."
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
          <h1 className="text-4xl font-bold mb-4">Cancellation Options</h1>
          <p className="text-xl max-w-3xl">Understanding StayHub's cancellation policies and how they protect both guests and hosts.</p>
        </div>
      </div>
      
      {/* Main content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Overview */}
        <div className="mb-16">
          <h2 className="text-2xl font-semibold mb-4">Cancellation Policy Overview</h2>
          <div className="bg-gray-50 p-8 rounded-xl">
            <p className="text-lg mb-4">
              StayHub offers different cancellation policies to accommodate various travel needs. When booking a property,
              always check which cancellation policy applies, as this determines your refund eligibility if you need to cancel.
            </p>
            <p className="text-lg mb-4">
              The policy that applies to your reservation will be clearly displayed before you book and can also be found in your
              reservation details after booking.
            </p>
            <div className="flex items-center mt-6 text-theme-primary">
              <AlertCircle size={24} className="mr-2" />
              <p className="font-medium">
                Note: Special events, holidays, and long-term stays may have different cancellation terms.
              </p>
            </div>
          </div>
        </div>
        
        {/* Cancellation Policies */}
        <div className="mb-16">
          <h2 className="text-2xl font-semibold mb-6">Cancellation Policies</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {cancellationPolicies.map((policy, index) => (
              <div key={index} className={`border ${policy.color} rounded-lg p-6`}>
                <div className="flex items-center mb-4">
                  <Calendar size={24} className={policy.iconColor} />
                  <h3 className="text-xl font-medium ml-3">{policy.title}</h3>
                </div>
                <p className="text-gray-700 mb-4">{policy.description}</p>
                <div className="mt-4">
                  <h4 className="font-medium mb-2">Policy details:</h4>
                  <ul className="list-disc pl-5 space-y-1">
                    {policy.details.map((detail, idx) => (
                      <li key={idx} className="text-gray-600">{detail}</li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
        
        {/* How to cancel */}
        <div className="mb-16">
          <h2 className="text-2xl font-semibold mb-6">How to Cancel Your Reservation</h2>
          <div className="border rounded-lg p-8">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="flex flex-col items-center text-center">
                <div className="bg-theme-primary/10 p-4 rounded-full mb-4">
                  <Calendar size={32} className="text-theme-primary" />
                </div>
                <h3 className="text-lg font-medium mb-2">Go to Trips</h3>
                <p className="text-gray-600">
                  Access your Trips page from your account menu and find the reservation you wish to cancel.
                </p>
              </div>
              <div className="flex flex-col items-center text-center">
                <div className="bg-theme-primary/10 p-4 rounded-full mb-4">
                  <CreditCard size={32} className="text-theme-primary" />
                </div>
                <h3 className="text-lg font-medium mb-2">Select Cancel Reservation</h3>
                <p className="text-gray-600">
                  Click on the reservation details and find the "Cancel reservation" option.
                </p>
              </div>
              <div className="flex flex-col items-center text-center">
                <div className="bg-theme-primary/10 p-4 rounded-full mb-4">
                  <HelpCircle size={32} className="text-theme-primary" />
                </div>
                <h3 className="text-lg font-medium mb-2">Review Refund Amount</h3>
                <p className="text-gray-600">
                  You'll see how much you'll be refunded based on the cancellation policy before confirming.
                </p>
              </div>
            </div>
          </div>
        </div>
        
        {/* FAQs */}
        <div className="mb-16">
          <h2 className="text-2xl font-semibold mb-6">Frequently Asked Questions</h2>
          <div className="space-y-6">
            {faqs.map((faq, index) => (
              <div key={index} className="border rounded-lg p-6">
                <h3 className="text-xl font-medium mb-2">{faq.question}</h3>
                <p className="text-gray-600">{faq.answer}</p>
              </div>
            ))}
          </div>
        </div>
        
        {/* Need more help */}
        <div className="bg-gray-50 rounded-xl p-8 text-center">
          <h2 className="text-2xl font-semibold mb-4">Need More Help?</h2>
          <p className="text-gray-600 mb-6 max-w-2xl mx-auto">
            Our support team is available 24/7 to assist with cancellations and refund questions.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link to="/support/help-center" className="bg-theme-primary text-white px-6 py-3 rounded-lg hover:bg-theme-primary-hover transition-colors">
              Contact Support
            </Link>
            <a href="#refund-policy" className="bg-white border border-gray-300 px-6 py-3 rounded-lg hover:bg-gray-50 transition-colors">
              View Full Refund Policy
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CancellationOptions;
