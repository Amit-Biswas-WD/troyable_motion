import { H1 } from "../HeadingStyle";

export const Banner = () => {
  return (
    <section className="container mx-auto">
      <div className="text-center">
        <h2 className="inline-flex items-center gap-3 text-white">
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
          Radison - AI Automation Partner
        </h2>

        <H1
          className={"max-w-[900px] mx-auto text-center my-4"}
          nameH1={"Transforming workflows with AI powered automation"}
        />
        <p
          className="max-w-[500px] mx-auto text-lg font-normal text-[#FFFFFFCC]"
        >
          Experience the future of business with intelligent, scalable
          automation solutions tailored to your needs
        </p>
      </div>
    </section>
  );
};
