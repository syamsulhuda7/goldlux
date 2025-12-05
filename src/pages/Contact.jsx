import SectionTitle from "../components/ui/SectionTitle";
import ContactForm from "../components/forms/ContactForm";

export default function Contact() {
  return (
    <div className="pt-20 max-w-4xl mx-auto px-6">
      <SectionTitle title="Contact Us" subtitle="We are here to help you" />
      <ContactForm />
    </div>
  );
}
