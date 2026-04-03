import { useState } from "react";
import { HiChevronUp, HiChevronDown } from "react-icons/hi";

// Categorized FAQs
const categorizedFaqs = [
  {
    category: "General",
    faqs: [
      {
        question: "What is Sentinel?",
        answer: "Sentinel is a smart security ecosystem designed for homes, apartments, and offices with real-time monitoring and instant alerts."
      },
      {
        question: "Does Sentinel require internet?",
        answer: "Yes, internet connectivity is required for real-time alerts and remote access."
      },
      {
        question: "Is Sentinel available nationwide?",
        answer: "Yes, Sentinel products can be shipped and installed across major cities."
      }
    ]
  },
  {
    category: "Products",
    faqs: [
      {
        question: "What products does Sentinel offer?",
        answer: "Sentinel offers mini cameras, dome cameras, PTZ cameras, motion sensors, glass break sensors, smoke detectors, and smart doorbells."
      },
      {
        question: "Are the cameras wireless?",
        answer: "Most Sentinel devices support wireless connectivity with optional wired power support."
      },
      {
        question: "Is video footage stored securely?",
        answer: "Yes, all footage is encrypted using military-grade encryption standards."
      }
    ]
  },
  {
    category: "Installation",
    faqs: [
      {
        question: "Do you provide installation support?",
        answer: "Yes, professional installation support is available in select cities."
      },
      {
        question: "Can I install Sentinel devices myself?",
        answer: "Yes, most devices are designed for easy DIY installation."
      }
    ]
  },
  {
    category: "Monitoring & App",
    faqs: [
      {
        question: "Is there a mobile app?",
        answer: "Yes, Sentinel offers a mobile dashboard for real-time monitoring and alerts."
      },
      {
        question: "How fast are alerts sent?",
        answer: "Alerts are typically delivered in under 2 seconds."
      },
      {
        question: "Can multiple users access one system?",
        answer: "Yes, authorized users can be added to access the same system."
      }
    ]
  },
  {
    category: "Billing & Orders",
    faqs: [
      {
        question: "What payment methods are supported?",
        answer: "We support UPI, cards, and net banking."
      },
      {
        question: "Can I track my order?",
        answer: "Yes, order tracking is available after purchase confirmation."
      },
      {
        question: "Is there a warranty?",
        answer: "All Sentinel products come with a standard manufacturer warranty."
      }
    ]
  }
];

export default function FAQAccordion() {
  const [openCategoryIndex, setOpenCategoryIndex] = useState(null);
  const [openFaqIndex, setOpenFaqIndex] = useState(null);

  const toggleCategory = (index) => {
    if (openCategoryIndex === index) {
      setOpenCategoryIndex(null);
      setOpenFaqIndex(null); // collapse all FAQs when closing category
    } else {
      setOpenCategoryIndex(index);
      setOpenFaqIndex(null); // reset FAQ selection
    }
  };

  const toggleFaq = (index) => {
    if (openFaqIndex === index) {
      setOpenFaqIndex(null);
    } else {
      setOpenFaqIndex(index);
    }
  };

  return (
    <div className="max-w-full mt-10 p-4 space-y-6">
      {categorizedFaqs.map((category, catIndex) => (
        <div key={catIndex} className="border-b border-b-secondary">
          <button
            onClick={() => toggleCategory(catIndex)}
            className="w-full flex justify-between items-center p-4 text-left font-bold  text-[clamp(1rem,2vw,2rem)] font-jakarta text-secondary focus:outline-none"
          >
            {category.category}
            {openCategoryIndex === catIndex ? <HiChevronUp /> : <HiChevronDown />}
          </button>

          <div
            className={`transition-all duration-300 overflow-hidden ${
              openCategoryIndex === catIndex ? "max-h-screen opacity-100" : "max-h-0 opacity-0"
            }`}
          >
            {category.faqs.map((faq, faqIndex) => (
              <div key={faqIndex} className="border-b last:border-none">
                <button
                  onClick={() => toggleFaq(faqIndex)}
                  className="w-full flex justify-between items-center p-4 text-left focus:outline-none font-semibold font-jakarta text-[22px]"
                >
                  {faq.question}
                  {openFaqIndex === faqIndex ? <HiChevronUp /> : <HiChevronDown />}
                </button>
                <div
                  className={`px-6 pb-4 transition-all duration-300 overflow-hidden font-inter text-[18px] ${
                    openFaqIndex === faqIndex ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
                  }`}
                >
                  <p className="text-gray-700">{faq.answer}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
