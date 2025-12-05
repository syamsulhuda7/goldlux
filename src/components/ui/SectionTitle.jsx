export default function SectionTitle({ title, subtitle }) {
  return (
    <div className="text-center mb-10">
      <h2 className="text-3xl font-bold text-gold">{title}</h2>
      {subtitle && (
        <p className="text-gray-600 dark:text-gray-300 mt-2">{subtitle}</p>
      )}
    </div>
  );
}
