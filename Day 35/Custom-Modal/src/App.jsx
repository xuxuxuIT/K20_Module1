import { useRef, useState } from "react";
import Modal from "./components/Modal";

function App() {
  const modalRef = useRef(null);
  const [agreed, setAgreed] = useState(false); // de hien thi tbao

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col items-center justify-center gap-4 p-4 text-gray-800">
      <h1 className="text-2xl font-bold">Đăng ký dịch vụ</h1>

      <button
        onClick={() => modalRef.current.open()}
        className="px-5 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
      >
        Mở bảng điều khoản
      </button>

      {agreed && (
        <p className="text-green-600 font-medium">
          Bạn đã đồng ý với điều khoản.
        </p>
      )}

      <Modal
        ref={modalRef}
        title="Điều khoản sử dụng"
        onAgree={() => setAgreed(true)}
      >
        <ul className="list-disc pl-5 space-y-2">
          <li>Bạn chịu trách nhiệm về thông tin tài khoản của mình.</li>
          <li>Không sử dụng dịch vụ cho mục đích vi phạm pháp luật.</li>
          <li>Chúng tôi có quyền cập nhật điều khoản và sẽ thông báo trước.</li>
        </ul>
      </Modal>
    </div>
  );
}

export default App;
