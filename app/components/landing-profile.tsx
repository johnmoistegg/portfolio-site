import Image from "next/image";

export default function LandingProfile() {
  return (
    <section className="py-12 flex flex-col items-center text-center">
      <div className="flex flex-col md:flex-row items-center justify-center gap-8 bg-white border border-slate-200 rounded-2xl shadow-md p-8 max-w-3xl w-full">
        <Image
          src="/professional.JPG"
          alt="Ivan Meir Morada"
          width={180}
          height={180}
          className="rounded-full object-cover shadow-xl shrink-0"
          priority
        />
        <div className="flex flex-col items-center md:items-start gap-3 text-center md:text-left">
          <h1 className="text-4xl font-bold text-slate-900 tracking-tight">
            Ivan Meir Morada
          </h1>
          <div className="flex flex-col gap-1 text-base text-slate-600">
            <span>Web Development | Software Development</span>
            <span>Technical Support | IT Operations</span>
          </div>
        </div>
      </div>
    </section>
  );
}
