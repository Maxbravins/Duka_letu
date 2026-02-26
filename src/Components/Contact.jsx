import React from "react";

const Contact = () => {
  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-6">
      <div className="bg-white w-full max-w-md rounded-xl shadow-md p-8">
        <h1 className="text-2xl font-bold text-center mb-6">
          Contact Us
        </h1>

        <form className="flex flex-col gap-4">
          <input
            type="text"
            placeholder="Name"
            required
            className="border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />

          <input
            type="email"
            placeholder="Email"
            required
            className="border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />

          <textarea
            placeholder="Message"
            rows="4"
            required
            className="border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
          />

          <button
            type="submit"
            className="bg-blue-600 text-white py-2 rounded-lg font-medium hover:bg-blue-700 transition active:scale-95"
          >
            Send Message
          </button>
        </form>
      </div>
    </div>
  );
};

export default Contact;
