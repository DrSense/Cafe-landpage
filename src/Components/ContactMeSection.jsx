import locationIcon from "../assets/location.svg";
import phoneIcon from "../assets/phone.svg";
import mailIcon from "../assets/mail.svg";
import { useState } from "react";


function Contact() {
  const initialState = {
    name: "",
    email: "",
    subject: "",
    message: "",
  };

  function validate(values) {
    const errors = {};
    if (!values.name.trim()) errors.name = "Name is required";
    if (!values.email.trim()) {
      errors.email = "Email is required";
    } else if (
      !/^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i.test(values.email)
    ) {
      errors.email = "Invalid email address";
    }
    if (!values.subject.trim()) errors.subject = "Subject is required";
    if (!values.message.trim()) errors.message = "Message is required";
    return errors;
  }

  return (
    <section id="contact" className="py-10 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-8"></div>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Contact Info */}
          <div className="bg-white p-6 md:p-8 rounded-lg shadow-md mb-6 lg:mb-0">
            <h2 className="text-2xl md:text-3xl font-bold mb-4">Contact Us</h2>
            <h3 className="text-lg md:text-xl font-semibold mb-6">Say Hello</h3>
            <div className="mb-4 flex items-start">
              <img src={locationIcon} alt="Location Icon" className="w-10 h-10 bg-teal-600 rounded-full p-1 mr-3" />
              <div>
                <span className="font-bold text-base">Location</span>
                <div className="text-sm mt-1">KG 9 Ave, Kigali, Rwanda</div>
              </div>
            </div>
            <div className="mb-4 flex items-start">
              <img src={mailIcon} alt="Mail Icon" className="w-10 h-10 bg-teal-600 rounded-full p-1 mr-3" />
              <div>
                <span className="font-bold text-base">Email</span>
                <div className="text-sm mt-1">businesscafe@info.com</div>
              </div>
            </div>
            <div className="mb-4 flex items-start">
              <img src={phoneIcon} alt="Phone Icon" className="w-10 h-10 bg-teal-600 rounded-full p-1 mr-3" />
              <div>
                <span className="font-bold text-base">Phone</span>
                <div className="text-sm mt-1">+250788183828, +250783787817</div>
              </div>
            </div>
          </div>
          <ContactForm />
        </div>
      </div>
    </section>
  );

  function ContactForm() {
    const [values, setValues] = useState(initialState);
    const [errors, setErrors] = useState({});
    const [submitted, setSubmitted] = useState(false);

    function handleChange(e) {
      setValues({ ...values, [e.target.name]: e.target.value });
      setErrors({ ...errors, [e.target.name]: "" });
    }

    function handleSubmit(e) {
      e.preventDefault();
      const validationErrors = validate(values);
      setErrors(validationErrors);
      if (Object.keys(validationErrors).length === 0) {
        setSubmitted(true);
        setValues(initialState);
        setTimeout(() => setSubmitted(false), 3000);
      }
    }

    return (
      <div className="bg-white p-6 md:p-8 rounded-lg shadow-md">
        <p className="text-base md:text-lg text-gray-600">Have Question?</p>
        <h4 className="text-lg md:text-xl font-semibold mb-3">Send a Message</h4>
        <form onSubmit={handleSubmit} noValidate>
          <div className="mb-4">
            <label htmlFor="name" className="block text-gray-700 text-sm font-bold mb-2">
              Name
            </label>
            <input
              type="text"
              id="name"
              name="name"
              value={values.name}
              onChange={handleChange}
              className={`shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline ${
                errors.name ? "border-red-500" : ""
              }`}
            />
            {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name}</p>}
          </div>
          <div className="mb-4">
            <label htmlFor="email" className="block text-gray-700 text-sm font-bold mb-2">
              Email
            </label>
            <input
              type="email"
              id="email"
              name="email"
              value={values.email}
              onChange={handleChange}
              className={`shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline ${
                errors.email ? "border-red-500" : ""
              }`}
            />
            {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email}</p>}
          </div>
          <div className="mb-4">
            <label htmlFor="subject" className="block text-gray-700 text-sm font-bold mb-2">
              Subject
            </label>
            <input
              type="text"
              id="subject"
              name="subject"
              value={values.subject}
              onChange={handleChange}
              className={`shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline ${
                errors.subject ? "border-red-500" : ""
              }`}
            />
            {errors.subject && <p className="text-red-500 text-xs mt-1">{errors.subject}</p>}
          </div>
          <div className="mb-6">
            <label htmlFor="message" className="block text-gray-700 text-sm font-bold mb-2">
              Your Message
            </label>
            <textarea
              id="message"
              name="message"
              rows="4"
              value={values.message}
              onChange={handleChange}
              className={`shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline ${
                errors.message ? "border-red-500" : ""
              }`}
            ></textarea>
            {errors.message && <p className="text-red-500 text-xs mt-1">{errors.message}</p>}
          </div>
          <div className="flex items-center justify-between">
            <button
              type="submit"
              className="bg-teal-600 hover:bg-teal-700 text-white font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline w-full"
            >
              Send Message
            </button>
          </div>
          {submitted && (
            <p className="text-green-600 text-sm mt-4 text-center">Message sent successfully!</p>
          )}
        </form>
      </div>
    );
  }
}

export default Contact;