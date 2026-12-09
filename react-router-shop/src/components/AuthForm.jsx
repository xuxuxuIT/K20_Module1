import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

function AuthForm({
  title,
  fields,
  submitText,
  footerText,
  footerTo,
  footerLabel,
}) {
  // Tạo state ban đầu: { email: "", password: "" ... }
  const [values, setValues] = useState(
    Object.fromEntries(fields.map((f) => [f.name, ""])),
  );
  const [errors, setErrors] = useState({});
  const navigate = useNavigate();

  const handleChange = (e) => {
    setValues({ ...values, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const newErrors = {};

    fields.forEach((f) => {
      if (!values[f.name].trim()) {
        newErrors[f.name] = `Vui lòng nhập ${f.label.toLowerCase()}`;
      }
    });

    if (values.confirmPassword && values.confirmPassword !== values.password) {
      newErrors.confirmPassword = "Mật khẩu nhập lại không khớp";
    }

    setErrors(newErrors);

    if (Object.keys(newErrors).length === 0) {
      alert(`${submitText} thành công (demo)`);
      navigate("/");
    }
  };

  return (
    <>
      <h1 className="text-2xl font-bold mb-6 text-center">{title}</h1>
      <form onSubmit={handleSubmit} noValidate>
        {fields.map((f) => (
          <label key={f.name} className="block mb-4">
            <span className="block text-sm font-medium mb-1">{f.label}</span>
            <input
              type={f.type}
              name={f.name}
              value={values[f.name]}
              onChange={handleChange}
              className="w-full border rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            {errors[f.name] && (
              <span className="text-sm text-red-600">{errors[f.name]}</span>
            )}
          </label>
        ))}
        <button className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700">
          {submitText}
        </button>
      </form>
      <p className="text-sm text-center mt-4">
        {footerText}{" "}
        <Link to={footerTo} className="text-blue-600">
          {footerLabel}
        </Link>
      </p>
    </>
  );
}

export default AuthForm;
