import { HiUser } from "react-icons/hi2";

const UserAvatar = ({ src, size = "w-16 h-16" }) => {
  return (
    <div
      className={`${size} rounded-full flex items-center justify-center bg-secondary border border-border`}
    >
      {src ? (
        <img
          src={src}
          alt="User"
          className="w-full h-full object-cover rounded-full"
        />
      ) : (
        <HiUser className="text-gray-400 w-1/2 h-1/2" />
      )}
    </div>
  );
};

export default UserAvatar;
