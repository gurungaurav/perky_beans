export default function FooterSection({
  title,
  description,
  children,
}: {
  title: string;
  description: string;
  children?: React.ReactNode;
}) {
  return (
    <section className="py-16 bg-green-950 text-white ">
      <div className="container mx-auto px-4 text-center">
        <h2 className="text-2xl md:text-3xl  font-bold mb-6">{title}</h2>
        <p className="text-lg mb-8 max-w-3xl mx-auto">{description}</p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          {children}
          {/* <button className="bg-green-700 hover:bg-green-800 duration-300 cursor-pointer text-white px-6 py-3 rounded-full font-medium transition-colors">
              Download PDF Menu
            {/* <button className="bg-white text-green-800 hover:bg-green-100 px-6 py-3 rounded-full font-medium transition-colors">
              Download PDF Menu
            </button>
            <button className="bg-green-700 hover:bg-green-800 duration-300 cursor-pointer text-white px-6 py-3 rounded-full font-medium transition-colors">
              Share Menu
            </button> */}
        </div>
      </div>
    </section>
  );
}
