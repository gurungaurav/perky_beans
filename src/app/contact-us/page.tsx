"use client";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import HeroLayout from "@/layouts/heroLayout";
import { Clock, MapPin, Phone, Mail, ArrowRight, Coffee } from "lucide-react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import heroPic from "../../../public/assets/EdbknXlZmx1EAVwxJ5YoNBMp-image-maker (1).jpg";
import Link from "next/link";
import FooterSection from "@/components/footerSection";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

// Form schema
const formSchema = z.object({
  name: z.string().min(2, {
    message: "Name must be at least 2 characters.",
  }),
  email: z.string().email({
    message: "Please enter a valid email address.",
  }),
  phone: z.string().min(10, {
    message: "Phone number must be at least 10 digits.",
  }),
  subject: z.string().min(5, {
    message: "Subject must be at least 5 characters.",
  }),
  message: z.string().min(10, {
    message: "Message must be at least 10 characters.",
  }),
});

export default function ContactPage() {
  // Form definition
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
      email: "",
      phone: "",
      subject: "",
      message: "",
    },
  });

  // Form submission handler
  function onSubmit(values: z.infer<typeof formSchema>) {
    console.log(values);
    // Here you would typically send the form data to your backend
    alert("Thank you for your message! We'll get back to you soon.");
    form.reset();
  }

  return (
    <main className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <HeroLayout
        title="Contact Us"
        description="We'd love to hear from you! Whether you have a question, feedback, or just want to say hello, feel free to reach out."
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
                      123 Coffee Street, Brewville, BV 12345
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="bg-green-100 p-3 rounded-lg">
                    <Mail className="h-6 w-6 text-green-800" />
                  </div>
                  <div>
                    <h3 className="font-medium text-gray-900">Email Us</h3>
                    <p className="text-gray-600">hello@yourcafe.com</p>
                    <p className="text-gray-600">reservations@yourcafe.com</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="bg-green-100 p-3 rounded-lg">
                    <Phone className="h-6 w-6 text-green-800" />
                  </div>
                  <div>
                    <h3 className="font-medium ">Call Us</h3>
                    <p className="text-gray-600">(123) 456-7890</p>
                    <p className="text-gray-600">Mon-Fri: 9am-5pm</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="bg-green-100 p-3 rounded-lg">
                    <Clock className="h-6 w-6 text-green-800" />
                  </div>
                  <div>
                    <h3 className="font-medium ">Opening Hours</h3>
                    <p className="text-gray-600">
                      Sunday - Saturday: 7am - 9pm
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
                    className="bg-green-50 p-3 rounded-lg hover:bg-green-100 transition-all duration-300 border border-green-100 hover:border-green-200 hover:scale-110"
                  >
                    <svg
                      className="h-6 w6 text-green-800"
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
          <div className="bg-white rounded-xl shadow-md border p-8">
            <h2 className="text-2xl font-semibold text-black font-sans mb-6">
              Send Us a Message
            </h2>
            <Form {...form}>
              <form
                onSubmit={form.handleSubmit(onSubmit)}
                className="space-y-6"
              >
                <FormField
                  control={form.control}
                  name="name"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-gray-700">Full Name</FormLabel>
                      <FormControl>
                        <Input
                          placeholder="Your name"
                          {...field}
                          className="bg-gray-50 border-gray-200 focus:border-amber-500"
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <FormField
                    control={form.control}
                    name="email"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-gray-700">Email</FormLabel>
                        <FormControl>
                          <Input
                            placeholder="your.email@example.com"
                            {...field}
                            className="bg-gray-50 border-gray-200 focus:border-amber-500"
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="phone"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-gray-700">Phone</FormLabel>
                        <FormControl>
                          <Input
                            placeholder="(123) 456-7890"
                            {...field}
                            className="bg-gray-50 border-gray-200 focus:border-amber-500"
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>

                <FormField
                  control={form.control}
                  name="subject"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-gray-700">Subject</FormLabel>
                      <FormControl>
                        <Input
                          placeholder="What's this about?"
                          {...field}
                          className="bg-gray-50 border-gray-200 focus:border-amber-500"
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="message"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-gray-700">Message</FormLabel>
                      <FormControl>
                        <Textarea
                          placeholder="Your message here..."
                          rows={5}
                          {...field}
                          className="bg-gray-50 border-gray-200 focus:border-amber-500"
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <Button
                  type="submit"
                  className="w-full  text-white py-6 text-base"
                >
                  Send Message
                </Button>
              </form>
            </Form>
          </div>
        </div>

        <div className="bg-white  overflow-hidden w-full">
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d14063.28543239821!2d83.94675291673117!3d28.2127396245203!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3995951e219b98ff%3A0xaea7a3eea61b12c4!2sPerky%20Beans!5e0!3m2!1sen!2snp!4v1747020903449!5m2!1sen!2snp"
            width="100%"
            height="400"
            style={{ border: 0 }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          ></iframe>
        </div>

        {/* FAQ Section */}
        <section className=" ">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
                Frequently Asked Questions
              </h2>
              <p className="text-lg text-gray-700 max-w-2xl mx-auto">
                Find answers to our most commonly asked questions.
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
          </div>
        </section>
      </div>

      <FooterSection
        title="Thank You for Visiting Us!"
        description="We appreciate your interest in Perky Beans. If you have any questions or need assistance, please don't hesitate to reach out."
      >
        {" "}
        <Button className=" px-8 py-6 text-base">Find Our Location</Button>
      </FooterSection>
    </main>
  );
}

const faqs = [
  {
    question: "Do you offer WiFi?",
    answer:
      "Yes, we offer free high-speed WiFi for all our customers. Just ask for the password at the counter.",
  },
  {
    question: "Are you pet-friendly?",
    answer:
      "We welcome well-behaved pets in our outdoor seating area. Service animals are welcome throughout the café.",
  },
  {
    question: "Do you have gluten-free options?",
    answer:
      "Yes, we offer a selection of gluten-free pastries and food items. Please ask our staff for today's options.",
  },
  {
    question: "Can I book the café for private events?",
    answer:
      "Yes, we offer private event bookings during evening hours. Please contact us for availability and pricing.",
  },
  {
    question: "Do you sell coffee beans to take home?",
    answer:
      "We sell our freshly roasted beans by the bag. You can choose from our selection of single-origin and blended coffees.",
  },
  {
    question: "Do you offer catering services?",
    answer:
      "Yes, we provide catering for meetings, events, and special occasions. Please contact us at least 48 hours in advance.",
  },
];
