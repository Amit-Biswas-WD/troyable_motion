"use client";
import { MdOutlineEmail } from "react-icons/md";
import { BiPhoneCall } from "react-icons/bi";
import { CiLocationOn } from "react-icons/ci";
import { H2 } from "../HeadingStyle";

export const Contacts = () => {
  const handleSubmit = (e) => {
    e.preventDefault();
    const form = e.target;
    const name = form.name.value;
    const email = form.email.value;
    const message = form.message.value;
    console.log("Form submitted!", name, email, message);
  };
  return (
    <section className="container mx-auto grid md:grid-cols-2 sm:grid-cols-1 sm:gap-5 md:gap-7 lg:gap-9 my-32">
      <div className="w-full p-6 mt-5 md:p-12 text-center md:text-left mx-auto">
        <H2
          className={"max-w-[600px] text-white"}
          nameH2={"Ask whatever you have in your mind"}
        />
        <p className="text-lg text-white text-opacity-80 font-normal my-3 max-w-[533px]">
          Whether you have questions or are ready to discuss your business,
          we’re here to help. Reach out today.
        </p>
        <ul className="text-base font-light text-white text-opacity-70 sm:text-center md:text-start">
          <li className="flex justify-center items-center gap-2">
            <MdOutlineEmail className="text-xl" />
            Wadmin@raddision.com
          </li>
          <li className="flex justify-center items-center gap-2">
            <BiPhoneCall className="text-xl" />
            (969) 819-8061
          </li>
          <li className="flex justify-center items-center gap-2">
            <CiLocationOn className="text-xl" />
            43 Roselle St. New York
          </li>
        </ul>
      </div>
      <div className="p-6 rounded-md sm:p-10 text-[#ffffffb3]">
        <form onSubmit={handleSubmit}>
          <div className="">
            <div>
              <label htmlFor="email" className="block mb-2 text-sm">
                Name
              </label>
              <input
                type="text"
                name="name"
                id="name"
                required
                placeholder="Youe name"
                className="w-full px-3 py-2 mb-1 border rounded-md bg-[#FFFFFF0F]"
              />
            </div>
            <div>
              <label htmlFor="email" className="block mb-2 text-sm">
                Email
              </label>
              <input
                type="email"
                name="email"
                id="email"
                required
                placeholder="Enter Your Email Here"
                className="w-full px-3 py-2 mb-1 border rounded-md bg-[#FFFFFF0F]"
              />
            </div>

            <div>
              <label htmlFor="message" className="block mb-1 text-sm">
                Message
              </label>
              <textarea
                name="message"
                id="message"
                placeholder="Enter your message here..."
                className="w-full h-[80px] px-3 py-2 border rounded-md bg-[#FFFFFF0F] "
                rows={4}
              />
            </div>
          </div>

          <button
            type="submit"
            className="w-full px-6 py-2 mt-4 text-white bg-[#512FEB] rounded-md hover:bg-[#313131]"
          >
            Submit
          </button>
        </form>
      </div>
    </section>
  );
};
