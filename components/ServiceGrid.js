// ICONS
import { RxDesktop, RxRocket, RxLockClosed, RxLightningBolt } from "react-icons/rx";
import { MdDeveloperMode, MdStorage } from "react-icons/md";

export const serviceData = [
  {
    icon: <MdDeveloperMode />,
    title: "Full Stack Web Apps",
    description:
      "End-to-end web applications with Next.js, React, Node.js and NestJS — from database design to polished UI.",
  },
  {
    icon: <RxLockClosed />,
    title: "Fintech & Payments",
    description:
      "Payment APIs and secure financial workflows with Stripe and Plaid, plus admin dashboards to monitor transactions.",
  },
  {
    icon: <RxRocket />,
    title: "API Development",
    description:
      "Robust REST APIs and third-party integrations (payments, Meta, AWS) with authentication and clean architecture.",
  },
  {
    icon: <RxDesktop />,
    title: "Responsive Frontends",
    description:
      "Accessible, pixel-perfect interfaces with Tailwind, MUI and Shadcn that work on every screen size.",
  },
  {
    icon: <MdStorage />,
    title: "Databases",
    description:
      "Schema design and optimisation with MongoDB, PostgreSQL and MySQL using Prisma, TypeORM and Mongoose.",
  },
  {
    icon: <RxLightningBolt />,
    title: "Performance & SEO",
    description:
      "SSR/ISR, caching with Redis, Core Web Vitals and SEO improvements so your product loads fast and ranks well.",
  },
];

const ServiceGrid = () => {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
      {serviceData.map((item) => (
        <div
          key={item.title}
          className="group bg-white/5 border border-white/10 rounded-xl p-5 flex gap-4 sm:flex-col hover:bg-white/10 hover:border-accent/40 transition-all duration-300"
        >
          <div className="text-accent text-3xl shrink-0">{item.icon}</div>
          <div>
            <h3 className="mb-1.5 text-base sm:text-lg font-medium">
              {item.title}
            </h3>
            <p className="text-[13px] sm:text-sm leading-relaxed">
              {item.description}
            </p>
          </div>
        </div>
      ))}
    </div>
  );
};

export default ServiceGrid;
