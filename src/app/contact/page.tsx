import ContactForm from "../../components/ContactForm";

export default function ContactPage() {
  return (
    <section className="max-w-4xl mx-auto px-6 py-20 text-center">
      <h2 className="text-4xl font-bold mb-6 text-pink-400">Contact Me</h2>
      <p className="text-gray-300 mb-10">
        Feel free to reach out for collaborations or just a friendly hello 👋
      </p>
      <ContactForm />
    </section>
  );
}
