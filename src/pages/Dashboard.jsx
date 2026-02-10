import { useState } from "react";
import { useAuth } from "../hooks/useAuth";
import Button from "../components/ui/Button";
import Modal from "../components/ui/Modal";
import UserAvatar from "../components/ui/UserAvatar";

// *** IMPORTS ***
import LogoImg from "../assets/images/Logo.png";
import BgPc from "../assets/images/bg-pc.jpg";
import { FiLogOut } from "react-icons/fi";

export default function Dashboard() {
  const { user, logout } = useAuth();
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleLogout = () => {
    setIsModalOpen(false);
    if (logout) logout();
  };

  return (
    <div className="flex h-screen bg-gray-50 overflow-hidden">
      {/* Sidebar */}
      <aside className="w-64 bg-sidebar border-r border-gray-200 flex flex-col justify-between p-6">
        <div>
          <div className="flex flex-col items-center mb-10 pt-4">
            <div className="w-16 h-16 rounded-full overflow-hidden mb-3">
              {user?.avatar ? (
                <img
                  src={user.avatar}
                  alt="User"
                  className="w-full h-full object-cover"
                />
              ) : (
                <UserAvatar />
              )}
            </div>
            <h3 className="font-bold text-gray-900">
              {user?.first_name || "Shahab Hosseini"}{" "}
              {user?.last_name || "Shahab Hosseini"}
            </h3>
            <p className="text-base text-gray-500">
              @{user?.username || "ShahabH"}
            </p>
          </div>
        </div>

        <Button
          variant="destructive"
          onClick={() => setIsModalOpen(true)}
          className="flex items-center gap-2 justify-center"
        >
          <FiLogOut /> Logout
        </Button>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex items-center justify-center p-10 relative bg-white">
        <div className="absolute top-0 left-0 w-full p-4 bg-sidebar">
          <img src={LogoImg} alt="Ariana Labs" className="h-8 w-auto" />
        </div>

        <div className="flex flex-col items-center justify-center opacity-80">
          <img
            src={BgPc}
            alt="Dashboard Placeholder"
            className="w-96 h-auto mix-blend-multiply opacity-25"
          />
        </div>
      </main>

      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title="Log out"
        description="Are you sure you want to sign out of your account?"
        icon={
          <div className="w-12 h-12 flex items-center justify-center rounded-full bg-white border-2 border-black mb-2 mx-auto">
            <span className="text-2xl font-bold">!</span>
          </div>
        }
        actions={
          <>
            <Button
              variant="outline"
              onClick={handleLogout}
              className="w-32 border-gray-300 text-black hover:bg-gray-50"
            >
              Log out
            </Button>
            <Button
              variant="primary"
              onClick={() => setIsModalOpen(false)}
              className="w-32 bg-[#1A1F36]"
            >
              Cancel
            </Button>
          </>
        }
      />
    </div>
  );
}
