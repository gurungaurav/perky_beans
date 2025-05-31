import HeroLayout from "@/layouts/heroLayout";
import { Clock, MapPin, Phone, Mail } from "lucide-react";
import heroPic from "../../../../public/assets/EdbknXlZmx1EAVwxJ5YoNBMp-image-maker (1).jpg";
import Link from "next/link";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import ContactUsForm from "@/app/_components/contact/contact-us-form";
import Find from "@/app/_components/find";

// Add metadata for better SEO
export const metadata = {
  title: "Contact Us | Perky Beans Coffee Shop - Pokhara, Nepal",
  description:
    "Get in touch with Perky Beans Coffee Shop in Pokhara. Visit our Lakeside location, call us, or send a message. Enjoy mountain views while sipping our specialty coffee.",
  keywords: [
    "Perky Beans contact",
    "coffee shop Pokhara contact",
    "Lakeside cafe phone number",
    "Annapurna view cafe location",
    "contact Perky Beans Nepal",
    "directions to Perky Beans",
    "Pokhara cafe reservation",
    "Perky Beans opening hours",
    "coffee shop near Fewa Lake",
    "email Perky Beans cafe",
    "Pokhara specialty coffee contact",
    "Perky Beans feedback form",
  ],
};

//TODO: FAQ
export default function ContactPage() {
  return (
    <main className="flex flex-col min-h-screen">
      {/* Schema.org Local Business markup */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "CafeOrCoffeeShop",
            name: "Perky Beans Coffee Shop",
            image: "https://www.perkybeanscafe.com/assets/1.jpg",
            telephone: "+977-61-XXXXXX",
            email: "hello@perkybeanspokhara.com",
            address: {
              "@type": "PostalAddress",
              streetAddress: "Lakeside Road",
              addressLocality: "Pokhara",
              addressRegion: "Gandaki Province",
              postalCode: "33700",
              addressCountry: "NP",
            },
            geo: {
              "@type": "GeoCoordinates",
              latitude: 28.2127396,
              longitude: 83.9467529,
            },
            url: "https://www.perkybeanscafe.com/contact-us",
            openingHoursSpecification: [
              {
                "@type": "OpeningHoursSpecification",
                dayOfWeek: [
                  "Monday",
                  "Tuesday",
                  "Wednesday",
                  "Thursday",
                  "Friday",
                  "Saturday",
                  "Sunday",
                ],
                opens: "07:00",
                closes: "21:00",
              },
            ],
            contactPoint: {
              "@type": "ContactPoint",
              telephone: "+977-61-XXXXXX",
              contactType: "customer service",
              availableLanguage: ["en", "ne"],
            },
          }),
        }}
      />

      {/* Hero Section */}
      <HeroLayout
        title="Contact Us"
        description="We'd love to hear from you! Whether you have a question, feedback, or just want to say hello, feel free to reach out to our Pokhara Lakeside coffee shop."
        image={heroPic.src}
      />

      <div className="space-y-16 pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 container mx-auto mt-16 max-w-7xl">
          {/* Contact Information */}
          <div className="space-y-8">
            <div className="bg-white rounded-xl shadow-md p-8 border h-full">
              <h2 className="text-2xl font-semibold mb-6">
                Contact Information
              </h2>
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="bg-green-100 p-3 rounded-lg">
                    <MapPin className="h-6 w-6 text-green-800" />
                  </div>
                  <div>
                    <h3 className="font-medium ">Our Location</h3>
                    <p className="text-gray-600">
                      Hallan Chowk, Center Point Lakeside, Pokhara 33411 Nepal
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="bg-green-100 p-3 rounded-lg">
                    <Mail className="h-6 w-6 text-green-800" />
                  </div>
                  <div>
                    <h3 className="font-medium text-gray-900">Email Us</h3>
                    <p className="text-gray-600">perkybeanspokhara@gmail.com</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="bg-green-100 p-3 rounded-lg">
                    <Phone className="h-6 w-6 text-green-800" />
                  </div>
                  <div>
                    <h3 className="font-medium ">Call Us</h3>
                    <p className="text-gray-600">+977-9804170252</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="bg-green-100 p-3 rounded-lg">
                    <Clock className="h-6 w-6 text-green-800" />
                  </div>
                  <div>
                    <h3 className="font-medium ">Opening Hours</h3>
                    <p className="text-gray-600">
                      Sunday - Saturday: 7:30am - 8:30pm
                    </p>
                  </div>
                </div>
              </div>
              <div className="pt-4 mt-4 border-t ">
                <div className="flex space-x-4">
                  <Link
                    href="https://www.facebook.com/perkybeanspokhara"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Visit our Facebook page"
                    className="bg-green-50 p-3 rounded-lg hover:bg-green-100 transition-all duration-300 border border-green-100 hover:border-green-200 hover:scale-110"
                  >
                    <svg
                      className="h-6 w-6 text-green-800"
                      fill="currentColor"
                      viewBox="0 0 24 24"
                      aria-hidden="true"
                    >
                      <path
                        fillRule="evenodd"
                        d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z"
                        clipRule="evenodd"
                      />
                    </svg>
                  </Link>
                  <Link
                    href="https://www.instagram.com/perkybeanspokhara/"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Follow us on Instagram"
                    className="bg-green-50 p-3 rounded-lg hover:bg-green-100 transition-all duration-300 border border-green-100 hover:border-green-200 hover:scale-110"
                  >
                    <svg
                      className="h-6 w-6 text-green-800"
                      fill="currentColor"
                      viewBox="0 0 24 24"
                      aria-hidden="true"
                    >
                      <path
                        fillRule="evenodd"
                        d="M12.315 2c2.43 0 2.784.013 3.808.06 1.064.049 1.791.218 2.427.465a4.902 4.902 0 011.772 1.153 4.902 4.902 0 011.153 1.772c.247.636.416 1.363.465 2.427.048 1.067.06 1.407.06 4.123v.08c0 2.643-.012 2.987-.06 4.043-.049 1.064-.218 1.791-.465 2.427a4.902 4.902 0 01-1.153 1.772 4.902 4.902 0 01-1.772 1.153c-.636.247-1.363.416-2.427.465-1.067.048-1.407.06-4.123.06h-.08c-2.643 0-2.987-.012-4.043-.06-1.064-.049-1.791-.218-2.427-.465a4.902 4.902 0 01-1.772-1.153 4.902 4.902 0 01-1.153-1.772c-.247-.636-.416-1.363-.465-2.427-.047-1.024-.06-1.379-.06-3.808v-.63c0-2.43.013-2.784.06-3.808.049-1.064.218-1.791.465-2.427a4.902 4.902 0 011.153-1.772A4.902 4.902 0 015.45 2.525c.636-.247 1.363-.416 2.427-.465C8.901 2.013 9.256 2 11.685 2h.63zm-.081 1.802h-.468c-2.456 0-2.784.011-3.807.058-.975.045-1.504.207-1.857.344-.467.182-.8.398-1.15.748-.35.35-.566.683-.748 1.15-.137.353-.3.882-.344 1.857-.047 1.023-.058 1.351-.058 3.807v.468c0 2.456.011 2.784.058 3.807.045.975.207 1.504.344 1.857.182.466.399.8.748 1.15.35.35.683.566 1.15.748.353.137.882.3 1.857.344 1.054.048 1.37.058 4.041.058h.08c2.597 0 2.917-.01 3.96-.058.976-.045 1.505-.207 1.858-.344.466-.182.8-.398 1.15-.748.35-.35.566-.683.748-1.15.137-.353.3-.882.344-1.857.048-1.055.058-1.37.058-4.041v-.08c0-2.597-.01-2.917-.058-3.96-.045-.976-.207-1.505-.344-1.858a3.097 3.097 0 00-.748-1.15 3.098 3.098 0 00-1.15-.748c-.353-.137-.882-.3-1.857-.344-1.023-.047-1.351-.058-3.807-.058zM12 6.865a5.135 5.135 0 110 10.27 5.135 5.135 0 010-10.27zm0 1.802a3.333 3.333 0 100 6.666 3.333 3.333 0 000-6.666zm5.338-3.205a1.2 1.2 0 110 2.4 1.2 1.2 0 010-2.4z"
                        clipRule="evenodd"
                      />
                    </svg>
                  </Link>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <ContactUsForm />
        </div>

        <div id="map" className="bg-white overflow-hidden w-full">
          <h2 className="sr-only">Our Location on Map</h2>
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d14063.28543239821!2d83.94675291673117!3d28.2127396245203!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3995951e219b98ff%3A0xaea7a3eea61b12c4!2sPerky%20Beans!5e0!3m2!1sen!2snp!4v1747020903449!5m2!1sen!2snp"
            width="100%"
            height="400"
            style={{ border: 0 }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            title="Perky Beans Cafe Location Map"
            aria-label="Google Maps showing Perky Beans location in Pokhara, Nepal"
          ></iframe>
        </div>

        {/* FAQ Section with Schema markup */}
        <section className=" ">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
                Frequently Asked Questions
              </h2>
              <p className="text-lg text-gray-700 max-w-2xl mx-auto">
                Find answers to our most commonly asked questions about Perky
                Beans Cafe in Pokhara.
              </p>
            </div>

            <Accordion type="single" collapsible className="max-w-6xl mx-auto">
              {faqs.map((faq, index) => (
                <AccordionItem key={index} value={`faq-${index}`}>
                  <AccordionTrigger className="text-lg font-medium text-gray-800">
                    {faq.question}
                  </AccordionTrigger>
                  <AccordionContent className="text-gray-600 text-base">
                    {faq.answer}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>

            {/* FAQ Schema Markup */}
            <script
              type="application/ld+json"
              dangerouslySetInnerHTML={{
                __html: JSON.stringify({
                  "@context": "https://schema.org",
                  "@type": "FAQPage",
                  mainEntity: faqs.map((faq) => ({
                    "@type": "Question",
                    name: faq.question,
                    acceptedAnswer: {
                      "@type": "Answer",
                      text: faq.answer,
                    },
                  })),
                }),
              }}
            />
          </div>
        </section>
      </div>

      <Find />
    </main>
  );
}
const faqs = [
  {
    question: "What makes organic coffee different from regular coffee?",
    answer:
      "Organic coffee is grown without harmful pesticides or synthetic chemicals, making it healthier. At Perky Beans, we serve organic coffee sourced from the hills of Nepal, known for its low acidity, mellow sweetness, and strong, well-balanced flavor.",
  },
  {
    question: "Is organic coffee healthier than regular coffee?",
    answer:
      "Yes! Organic coffee contains more natural antioxidants and fewer chemical residues. It’s gentler on the stomach and may help reduce inflammation while boosting energy naturally.",
  },
  {
    question: "Where is your coffee sourced from?",
    answer:
      "Our beans are grown in the mid-western hills of Nepal, using traditional organic farming methods. This local sourcing supports small farmers and gives our coffee a distinct Nepali taste.",
  },
  {
    question: "Where is Perky Beans located?",
    answer:
      "Perky Beans is a cozy cafe in Pokhara, located at Lakeside, Pokhara. We’ve been proudly serving locals and tourists since 2008 with a warm atmosphere, great food, and flavorful coffee.",
  },
  {
    question: "What’s on the menu at Perky Beans?",
    answer:
      "Along with our organic coffee, we offer fruit salads, smoothie bowls, pancakes, set breakfasts, milkshakes, cold brews, and a full menu of both Western and Nepali dishes.",
  },
  {
    question: "Is your café good for tourists visiting Pokhara?",
    answer:
      "Absolutely! Our café is tourist-friendly, with English-speaking staff, comfortable seating, Wi-Fi, and a relaxed vibe. Whether you're heading out on a trek or just relaxing by the lake, we’re a great stop.",
  },
  {
    question: "What makes Perky Beans one of the best cafes in Pokhara?",
    answer:
      "We offer high-quality organic coffee, a relaxing atmosphere filled with green plants, friendly service, and a diverse menu. Plus, we’re locally owned and have been a part of the Pokhara community since 2008.",
  },
];
