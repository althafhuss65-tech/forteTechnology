import { ArrowRight, Phone } from "lucide-react";
import { prisma } from "@/lib/prisma";

interface ContactCTAContent {
  eyebrow?: string;
  heading?: string;
  body?: string;
}

const D = {
  eyebrow: "Get in touch",
  heading: "Ready to protect, restore and extend the life of your assets?",
  body: "Tell us about your project and our team will assess your requirements and recommend the right coating system - regardless of the size or complexity of the job.",
};

export default async function ContactCTA({ content }: { content?: ContactCTAContent }) {
  const c = { ...D, ...content };

  let phone = "+91 9946976356";
  let phone2 = "+91 7899298718";
  try {
    const rows = await prisma.siteSetting.findMany({ where: { key: { in: ["phone", "phone2"] } } });
    for (const r of rows) {
      if (r.key === "phone"  && r.value) phone  = r.value;
      if (r.key === "phone2" && r.value) phone2 = r.value;
    }
  } catch {
    // fall through to defaults
  }

  return (
    <section style={{ backgroundColor: "#354B35" }}>
      <div className="container">
        <div className="row justify-content-center text-center">
          <div className="col-xl-8 col-lg-9" data-anime='{ "el": "childs", "translateY": [30,0], "opacity": [0,1], "duration": 600, "delay": 0, "staggervalue": 200, "easing": "easeOutQuad" }'>
            <span className="fs-15 mb-10px fw-500 d-block" style={{ color: "#E8EDE3" }}>{c.eyebrow}</span>
            <h3 className="alt-font ls-minus-1px mb-30px" style={{ color: "#FFFFFF" }}>{c.heading}</h3>
            <p className="w-75 mx-auto md-w-100 mb-40px" style={{ color: "rgba(255,255,255,0.65)" }}>{c.body}</p>
            <div className="d-flex flex-column flex-md-row justify-content-center align-items-center gap-3">
              <a href="/contact" className="btn btn-medium btn-white btn-round-edge fw-500">
                <span>
                  <span className="btn-double-text" data-text="Get a quote">Get a quote</span>
                  <span><ArrowRight size={14} strokeWidth={2} /></span>
                </span>
              </a>
              <div className="d-flex flex-column align-items-center align-items-md-start gap-1">
                <span className="fw-500 align-middle fs-18" style={{ color: "#fff" }}>
                  <Phone size={16} strokeWidth={1.5} style={{ display: "inline", verticalAlign: "middle" }} className="me-10px" />
                  <a href={`tel:${phone.replace(/\s/g, "")}`} style={{ color: "#fff", textDecoration: "none" }}>{phone}</a>
                </span>
                <span className="fw-500 align-middle fs-18" style={{ color: "#fff" }}>
                  <Phone size={16} strokeWidth={1.5} style={{ display: "inline", verticalAlign: "middle" }} className="me-10px" />
                  <a href={`tel:${phone2.replace(/\s/g, "")}`} style={{ color: "#fff", textDecoration: "none" }}>{phone2}</a>
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
