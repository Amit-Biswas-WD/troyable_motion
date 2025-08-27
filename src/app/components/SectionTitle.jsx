import { H3 } from "./HeadingStyle";

export const SectionTitle = ({ heading, title, paragraph }) => {
  return (
    <section className="container mx-auto  sm:mb-6 md:mb-7 lg:mb-8">
      <h2 className="flex justify-center text-white px-3 py-2 rounded-lg bg-gray-950">
        {heading}
      </h2>

      <H3
        className="max-w-[900px] mx-auto text-center my-6"
        nameH3={`${title}`}
      />

      <p className="max-w-[500px] mx-auto text-center text-lg font-normal text-white/80">
        {paragraph}
      </p>
    </section>
  );
};
