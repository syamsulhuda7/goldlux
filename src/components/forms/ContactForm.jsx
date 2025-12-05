export default function ContactForm() {
  return (
    <form className="space-y-4">
      <input
        type="text"
        placeholder="Your Name"
        className="w-full px-4 py-2 border rounded"
      />
      <input
        type="email"
        placeholder="Email"
        className="w-full px-4 py-2 border rounded"
      />
      <textarea
        rows="5"
        placeholder="Message"
        className="w-full px-4 py-2 border rounded"
      />
      <button className="w-full bg-yellow-700 text-white py-2 rounded">
        Send Message
      </button>
    </form>
  );
}
