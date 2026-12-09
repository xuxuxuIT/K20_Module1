import AuthForm from "../components/AuthForm";

const fields = [
  { name: "name", label: "Họ tên", type: "text" },
  { name: "email", label: "Email", type: "email" },
  { name: "password", label: "Mật khẩu", type: "password" },
  { name: "confirmPassword", label: "Nhập lại mật khẩu", type: "password" },
];

function SignUpPage() {
  return (
    <AuthForm
      title="Đăng ký"
      fields={fields}
      submitText="Đăng ký"
      footerText="Đã có tài khoản?"
      footerTo="/sign-in"
      footerLabel="Đăng nhập"
    />
  );
}

export default SignUpPage;
