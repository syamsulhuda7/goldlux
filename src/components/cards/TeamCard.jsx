export default function TeamCard({ member }) {
  return (
    <div className="text-center">
      <img
        src={member.photo}
        className="w-40 h-40 mx-auto rounded-full object-cover"
      />
      <h3 className="mt-3 font-semibold">{member.name}</h3>
      <p className="text-gray-600 dark:text-gray-300">{member.role}</p>
    </div>
  );
}
