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
    <section className="py-16 bg-green-950 relative overflow-hidden ">
      <div className="absolute inset-0 opacity-10">
        <div
          className="absolute top-0 left-0 w-full h-full"
          style={{
            backgroundImage:
              "url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAiIGhlaWdodD0iNDAiIHZpZXdCb3g9IjAgMCA0MCA0MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIiBvcGFjaXR5PSIwLjEiPjxkZWZzPjxwYXR0ZXJuIGlkPSJwYXR0ZXJuIiB3aWR0aD0iNDAiIGhlaWdodD0iNDAiIHBhdHRlcm5Vbml0cz0idXNlclNwYWNlT25Vc2UiIHBhdHRlcm5UcmFuc2Zvcm09InJvdGF0ZSgxMzUpIj48cmVjdCB3aWR0aD0iMjAiIGhlaWdodD0iMjAiIHg9IjAiIHk9IjAiIGZpbGw9IiNmZmYiLz48cmVjdCB3aWR0aD0iMTAiIGhlaWdodD0iMTAiIHg9IjAiIHk9IjAiIGZpbGw9IiNmZmYiIG9wYWNpdHk9IjAuMiIvPjwvcGF0dGVybj48L2RlZnM+PHJlY3Qgd2lkdGg9IjEwMCUiIGhlaWdodD0iMTAwJSIgZmlsbD0idXJsKCNwYXR0ZXJuKSIvPjwvc3ZnPg==')",
            backgroundSize: "40px 40px",
          }}
        ></div>
      </div>
      <div className="container mx-auto px-4 text-center relative">
        <h2 className="text-2xl md:text-3xl  font-bold mb-6 text-[#e8c887]">
          {title}
        </h2>
        <p className="text-lg mb-8 max-w-3xl mx-auto text-[#d1e0d1]">
          {description}
        </p>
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
