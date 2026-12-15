import { forwardRef, useImperativeHandle, useState } from "react";

const Modal = forwardRef(function Modal({ title, children, onAgree }, ref) {
  const [isOpen, setIsOpen] = useState(false);

  useImperativeHandle(
    ref,
    () => ({
      open() {
        setIsOpen(true);
      },
      close() {
        setIsOpen(false);
      },
    }),
    [],
  );

  const handleAgree = () => {
    if (onAgree) onAgree(); // báo cho cha biết người dùng đã đồng ý
    setIsOpen(false); // rồi tự đóng
  };

  // Đóng thì không vẽ gì
  if (!isOpen) return null;

  return (
    //bam nen toi thi dong
    <div
      className="fixed inset-0 z-20 bg-black/50 flex items-center justify-center p-4"
      onClick={() => setIsOpen(false)}
    >
      {/* Bấm trong khung trắng thì không đóng */}
      <div
        className="bg-white rounded-lg shadow-xl w-full max-w-lg p-6"
        onClick={(e) => e.stopPropagation()}
      >
        <h2 className="text-xl font-bold mb-4">{title}</h2>

        <div className="text-gray-700 mb-6">{children}</div>

        <div className="flex justify-end gap-3">
          <button
            onClick={() => setIsOpen(false)}
            className="px-4 py-2 border rounded-lg hover:bg-gray-100"
          >
            Đóng
          </button>
          <button
            onClick={handleAgree}
            className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
          >
            Đồng ý
          </button>
        </div>
      </div>
    </div>
  );
});

export default Modal;
