import { SectionTitle } from "../SectionTitle";

const data = [
  {
    id: 1,
    image: "dean-watson.png",
    name: "Dean Watson",
    role: "Managing director",
    company: "Farmland",
    review:
      "Radison transformed our workflow with incredible AI solutions. Their expertise truly exceeded all expectations!",
  },
  {
    id: 2,
    image: "emily-zhang.png",
    name: "Emily Zhang",
    role: "CEO",
    company: "Futuresync",
    review:
      "Radison provided game-changing insights that helped us optimize processes and scale operations fast.",
  },
  {
    id: 3,
    image: "james-carter.png",
    name: "James Carter",
    role: "Marketing director",
    company: "Innolystic",
    review:
      "Radison’s AI tools revolutionized how we work, saving time and driving our productivity forward.",
  },
  {
    id: 4,
    image: "liam-walker.png",
    name: "Liam Walker",
    role: "Product manager",
    company: "Brightpath",
    review:
      "Working with Radison has been seamless. Their solutions are both innovative and highly effective.",
  },
  {
    id: 5,
    image: "miguel-torres.png",
    name: "Miguel Torres",
    role: "IT consultant",
    company: "Alphaedge",
    review:
      "Thanks to Radison, we’ve achieved incredible growth by automating tasks and improving accuracy.",
  },
  {
    id: 6,
    image: "priya-sharma.png",
    name: "Priya Sharma",
    role: "Founder",
    company: "NexGen",
    review:
      "The team at Radison delivered outstanding results, improving our efficiency beyond what we imagined!",
  },
];

export const Testimonials = () => {
  return (
    <section className="container mx-auto my-32">
      <SectionTitle
        heading={"Testimonials"}
        paragraph={"Discover how we’ve driven growth and innovation."}
        title={"Trusted by satisfied clients"}
      />
      <div className="grid sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3 sm:gap-5 md:gap-7 lg:gap-9">
        {data.map((item) => (
          <div
            key={item.id}
            className="col-span-1 bg-[rgba(49,48,48,0.06)] border border-[rgba(255,255,255,0.1)] rounded-3xl sm:p-4 md:p-6 lg:p-8 text-white max-w-[553px]"
          >
            <p className="text-white/70 font-normal text-base">
              "{item.review}"
            </p>
            <div className="flex flex-col sm:flex-row items-center sm:items-start sm:gap-5 md:gap-5 lg:gap-6 mt-6 mx-auto">
              {/* Image */}
              <div className="w-14 h-14 my-auto">
                <img className="w-full h-full rounded-xl" src="/image/image.png" alt="" />
              </div>

              {/* Text */}
              <div className="mt-3 sm:mt-0">
                <p className="text-xl sm:text-2xl md:text-2xl font-semibold">
                  {item.name}
                </p>
                <p className="text-white/70 font-normal text-base flex items-center sm:gap-1 md:gap-2">
                  {item.role} :<span>{item.company}</span>
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};
