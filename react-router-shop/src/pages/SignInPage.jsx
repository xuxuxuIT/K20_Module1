import AuthForm from "../components/AuthForm";

const fields = [
  { name: "email", label: "Email", type: "email" },
  { name: "password", label: "Mật khẩu", type: "password" },
];

function SignInPage() {
  return (
    <AuthForm
      title="Đăng nhập"
      fields={fields}
      submitText="Đăng nhập"
      footerText="Chưa có tài khoản?"
      footerTo="/sign-up"
      footerLabel="Đăng ký"
    />
  );
}

export default SignInPage;
