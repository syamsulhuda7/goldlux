export default function TestimonialCard({ testimonial }) {
  return (
    <div className="bg-white dark:bg-gray-800 shadow rounded-xl p-5">
      <p className="italic">"{testimonial.text}"</p>
      <p className="mt-2 font-semibold">- {testimonial.name}</p>
    </div>
  );
}
