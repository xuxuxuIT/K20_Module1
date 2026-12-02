import { useEffect, useState } from "react";
import UserProfileCard from "./components/UserProfileCard";

function App() {
  const [userId, setUserId] = useState(1);
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    // Dùng để huỷ request cũ khi userId đổi hoặc component bị unmount
    const controller = new AbortController();

    const fetchUser = async () => {
      try {
        setLoading(true);
        setError(null);

        const res = await fetch(`https://dummyjson.com/users/${userId}`, {
          signal: controller.signal,
        });
        if (!res.ok) {
          throw new Error(`Không tìm thấy người dùng (mã lỗi ${res.status})`);
        }

        const data = await res.json();
        setUser(data);
      } catch (err) {
        if (err.name === "AbortError") return; // request cũ bị huỷ, bỏ qua
        setUser(null);
        setError(`Lỗi: ${err.message}`);
      } finally {
        if (!controller.signal.aborted) setLoading(false);
      }
    };

    fetchUser();

    // Cleanup: chạy khi userId đổi hoặc component unmount
    return () => controller.abort();
  }, [userId]);

  return (
    <div className="min-h-screen bg-slate-50 p-6">
      <div className="mx-auto max-w-md">
        <h1 className="mb-4 text-center text-2xl font-bold">
          Người dùng #{userId}
        </h1>

        <div className="mb-4 flex justify-between gap-3">
          <button
            onClick={() => setUserId(userId - 1)}
            disabled={userId <= 1}
            className="rounded bg-slate-700 px-4 py-2 text-white disabled:bg-gray-300"
          >
            User Trước
          </button>
          <button
            onClick={() => setUserId(userId + 1)}
            className="rounded bg-indigo-600 px-4 py-2 text-white"
          >
            User Tiếp Theo
          </button>
        </div>

        {loading && (
          <p className="text-center text-gray-500">
            Đang tải dữ liệu người dùng...
          </p>
        )}

        {error && (
          <p className="rounded border border-red-300 bg-red-50 p-3 text-center text-red-600">
            {error}
          </p>
        )}

        {!loading && !error && user && <UserProfileCard user={user} />}
      </div>
    </div>
  );
}

export default App;
