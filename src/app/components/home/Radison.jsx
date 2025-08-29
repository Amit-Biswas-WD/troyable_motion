import { Button } from "../Button";
import { H1, H2 } from "../HeadingStyle";

export const Radison = () => {
  return (
    <section className="max-w-[1200px] mx-auto lg:my-32 md:my-32 my-12 px-4 sm:px-4 md:px-4 lg:px-4">
      <div className="">
        <h2 className="flex justify-center items-center gap-3 text-white">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="25.714"
            height="26.25"
            fill="none"
            overflow="visible"
          >
            <path
              d="M 12.857 6.563 C 12.857 10.187 9.979 13.125 6.429 13.125 L 0 13.125 L 0 6.563 C 0 2.938 2.878 0 6.429 0 C 9.979 0 12.857 2.938 12.857 6.563 Z M 12.857 19.688 C 12.857 16.063 15.735 13.125 19.286 13.125 L 25.714 13.125 L 25.714 19.688 C 25.714 23.312 22.836 26.25 19.286 26.25 C 15.735 26.25 12.857 23.312 12.857 19.688 Z M 0 19.688 C 0 23.312 2.878 26.25 6.429 26.25 L 12.857 26.25 L 12.857 19.688 C 12.857 16.063 9.979 13.125 6.429 13.125 C 2.878 13.125 0 16.063 0 19.688 Z M 25.714 6.563 C 25.714 2.938 22.836 0 19.286 0 L 12.857 0 L 12.857 6.563 C 12.857 10.187 15.735 13.125 19.286 13.125 C 22.836 13.125 25.714 10.187 25.714 6.563 Z"
              fill="rgb(255, 255, 255)"
            />
          </svg>
          Radison
        </h2>
        <H2
          className="max-w-[320px] md:max-w-[400px] lg:max-w-[460px] 
                       text-[28px] md:text-[40px] lg:text-[50px] 
                       font-medium text-white text-center mx-auto"
          nameH2={"Let’s talk about your next big move"}
        />
        <p className="max-w-[350px] mx-auto text-center text-lg font-normal text-white/80 blur-[0.5px] my-5">
          Hop on a call with us to see how our services can accelerate your
          growth.
        </p>
        <div className="flex justify-center mt-5">
          <Button className={""} text={"Schedule a quick call"} />
        </div>
        <div className="flex justify-center my-3">
          <p className="text-white/60 font-normal">
            Its <span className="text-white font-medium">Free</span>{" "}
          </p>
        </div>
      </div>
    </section>
  );
};
