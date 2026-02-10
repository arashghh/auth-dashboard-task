import { IoAlertCircleOutline, IoClose } from "react-icons/io5";
import Button from "./Button";

const Modal = ({
  isOpen,
  onClose,
  title,
  description,
  icon,
  actions,
  onConfirm,
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-[2px] animate-fade-in">
      <div className="bg-white rounded-lg p-6 w-[420px] relative shadow-xl animate-zoom-in">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 transition-colors"
        >
          <IoClose size={24} />
        </button>

        <div className="flex flex-col items-center text-center">
          <div className="mb-4 text-primary p-3 rounded-full">
            {icon || <IoAlertCircleOutline size={40} />}
          </div>

          <h3 className="text-xl font-bold text-primary mb-2">{title}</h3>
          <p className="text-sm text-gray-500 mb-8 leading-relaxed px-2">
            {description}
          </p>

          {actions ? (
            <div className="flex gap-3 w-full">{actions}</div>
          ) : (
            <div className="flex gap-3 w-full">
              <Button
                variant="outline"
                onClick={onConfirm || onClose}
                className="flex-1"
              >
                Confirm
              </Button>
              <Button variant="primary" onClick={onClose} className="flex-1">
                Cancel
              </Button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Modal;
