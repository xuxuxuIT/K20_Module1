import menuLink from "./menuLink.js";

export default function AuthLayout(content, path) {
  return `
    <div class="min-h-screen flex flex-col items-center justify-center bg-gray-100 p-4">
      <div class="flex gap-2 mb-6">
        ${menuLink("/", "Home", path)}
        ${menuLink("/sign-in", "Sign In", path)}
        ${menuLink("/sign-up", "Sign Up", path)}
      </div>
      <div class="w-full max-w-sm bg-white p-6 rounded-lg shadow">${content}</div>
    </div>
  `;
}
