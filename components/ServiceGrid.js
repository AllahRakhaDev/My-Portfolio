// ICONS
import { RxDesktop, RxRocket, RxLockClosed, RxLightningBolt } from "react-icons/rx";
import { MdDeveloperMode, MdStorage } from "react-icons/md";

export const serviceData = [
  {
    icon: <RxLockClosed />,
    title: "Fintech & Payments",
    description:
      "Payment and balance flows with Stripe and Plaid, banking Mini Apps, cron-driven transaction processing and security for financial workflows.",
  },
  {
    icon: <MdDeveloperMode />,
    title: "Full Stack Web Apps",
    description:
      "Next.js (SSR/ISR) front ends on top of Node.js, Express and NestJS services — built and maintained in production teams.",
  },
  {
    icon: <RxRocket />,
    title: "APIs & Integrations",
    description:
      "REST and WebSocket APIs with JWT auth, plus integrations with Stripe, Plaid, Meta APIs and AWS S3.",
  },
  {
    icon: <RxDesktop />,
    title: "Admin Panels & CRMs",
    description:
      "Internal tools with role- and permission-based access (RBAC), data exports and Retool dashboards for operations teams.",
  },
  {
    icon: <MdStorage />,
    title: "Databases & Cloud",
    description:
      "PostgreSQL, MongoDB, MySQL and Redis with Prisma, TypeORM or Mongoose, deployed on AWS EC2 with PM2 or Docker.",
  },
  {
    icon: <RxLightningBolt />,
    title: "Performance & SEO",
    description:
      "Technical SEO and performance work — took Quick Topups to 100/100 Ahrefs Site Health and #1 on Google for its main keyword.",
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
