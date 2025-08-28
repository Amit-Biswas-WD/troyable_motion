import { H3 } from "./HeadingStyle";

export const SectionTitle = ({ heading, title, paragraph }) => {
  return (
    <section className="container mx-auto  sm:mb-6 md:mb-7 lg:mb-8">
      <h2 className="block text-center text-white px-3 py-2 bg-white/5 border border-white/15 rounded-lg blur-[.5px] w-fit mx-auto">
        {heading}
      </h2>

      <H3
        className="sm:max-w-[400px] md:max-w-[700px] lg:max-w-[900px] mx-auto text-center my-6 sm:text-[26px] md:text-[32px] lg:text-[40px]"
        nameH3={`${title}`}
      />

      <p className="sm:max-w-[380px] md:max-w-[500px] lg:max-w-[500px] mx-auto text-center text-lg font-normal text-white/80 blur-[0.5px]">
        {paragraph}
      </p>
    </section>
  );
};
