const contactItems = [
  { label: "LinkedIn", value: "Alejandro Pablos Sánchez", href: "https://www.linkedin.com/in/alejandro-pablos-sanchez", target: "_blank" },
  { label: "Phone", value: "+47 46 25 96 07", href: "tel:+4746259607", target: "_self" },
  { label: "Email", value: "alejandropablos@hotmail.es", href: "mailto:alejandropablos@hotmail.es", target: "_self" },
];

export default function Contact() {
  return (
    <section id="contact" data-tone="split" className="contact">
      <div data-tone="apricot" className="contact-half">
        <div>
          <h2>Get in touch.</h2>
          <p className="lead mt-8 max-w-[32rem]">
            I’m open to AI and business-facing roles across Europe, in startups or larger companies. Feel free to reach out, I’d be happy to hear from you. I speak Spanish, English and conversational Norwegian.
          </p>
        </div>
        <p className="label">Alejandro Pablos Sánchez, Oslo, Norway</p>
      </div>
      <div data-tone="navy" className="contact-half">
        <ul>
          {contactItems.map((c) => (
            <li key={c.label}>
              <a href={c.href} target={c.target} rel="noopener noreferrer" className="contact-row">
                <span className="label">{c.label}</span>
                <span className="contact-value">{c.value}</span>
              </a>
            </li>
          ))}
        </ul>
        <p className="label">© 2026</p>
      </div>
    </section>
  );
}
