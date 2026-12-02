import UserSkillBadge from "./UserSkillBadge";

function UserProfileCard({ user }) {
  const fullName = `${user.firstName} ${user.lastName}`;
  const isOnline = user.age > 25;

  const infos = [
    { key: "role", text: user.role },
    { key: "gender", text: user.gender },
    { key: "bloodGroup", text: user.bloodGroup },
    { key: "department", text: user.company?.department },
  ];

  const handleContact = () => {
    alert(`Đang kết nối với ${user.firstName} qua email ${user.email}...`);
  };
  return (
    <div className="rounded-xl border bg-white p-6 shadow">
      <div className="flex items-center gap-4">
        <img
          src={user.image}
          alt={fullName}
          className="h-20 w-20 rounded-full bg-gray-100"
        />
        <div>
          <h2 className="text-lg font-bold">{fullName}</h2>
          <p className="text-sm text-gray-500">
            {user.company?.title} - {user.company?.name}
          </p>
        </div>
      </div>

      <div className="mt-4 flex items-center gap-2 text-sm">
        <span
          className={`h-3 w-3 rounded-full ${isOnline ? "bg-green-400" : "bg-gray-400"}`}
        />
        <span>{isOnline ? "Online" : "Offline"}</span>
      </div>

      <div className="mt-4 flex flex-wrap gap-2">
        {infos.map((info) => (
          <UserSkillBadge key={info.key} text={info.text} />
        ))}
      </div>

      <button
        onClick={handleContact}
        className="mt-5 w-full rounded bg-indigo-600 py-2 text-white"
      >
        Liên hệ
      </button>
    </div>
  );
}
export default UserProfileCard;
