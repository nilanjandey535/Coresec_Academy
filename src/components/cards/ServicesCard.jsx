import { ArrowRight, CheckCircle } from "lucide-react";
function ServicesCard({ service, index, onOpenProposalModal }) {
  return (
    <section
      className={`grid lg:grid-cols-2 gap-14 items-stretch p-8 rounded-2xl border-2 bg-white ${
        index % 2 === 1 ? "lg:flex-row-reverse" : ""
      }`}
      style={{ borderColor: "#e5e5e5" }}
    >
      <div className={index % 2 === 1 ? "lg:order-2" : ""}>
        <section>
          <h2 className="text-3xl font-bold text-black mb-4">{service.title}</h2>
          <p className="text-lg mb-6 font-medium" style={{ color: "#262626" }}>{service.description}</p>
        </section>
        <section className="space-y-3 mb-6">
          {service.features.map((feature, i) => (
            <div key={i} className="flex items-start gap-3">
              <CheckCircle className="shrink-0 mt-1" size={20} style={{ color: "#DC2626" }} />
              <span className="text-black font-medium">{feature}</span>
            </div>
          ))}
        </section>
        <section className="mb-6">
          <div className="text-sm font-bold text-black mb-2">Technologies:</div>
          <div className="flex flex-wrap gap-2">
            {service.technologies.map((tech, i) => (
              <span
                key={i}
                className="px-3 py-1 rounded-full text-sm font-semibold text-white"
                style={{ backgroundColor: "#DC2626" }}
              >
                {tech}
              </span>
            ))}
          </div>
        </section>
        <button
          onClick={onOpenProposalModal}
          className="px-6 py-3 text-white font-bold rounded-full transition-all inline-flex items-center gap-2 hover:opacity-90"
          style={{ backgroundColor: "#DC2626" }}
        >
          Request a Training Proposal
          <ArrowRight size={20} />
        </button>
      </div>
      <div className={index % 2 === 1 ? "lg:order-1" : ""}>
        <img
          src={service.image}
          alt=""
          className="rounded-2xl w-full h-full object-cover border-2"
          style={{ borderColor: "#e5e5e5" }}
        />
      </div>
    </section>
  );
}

export default ServicesCard;
