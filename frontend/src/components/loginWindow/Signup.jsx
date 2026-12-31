import { useState, useEffect } from "react";
import { signup, checksession } from "../../api/auth";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "sonner";
import "./Signup.css";

const initialInfo = {
  username: "",
  password: "",
  email: "",
  confPassword: "",
};

const inputFields = [
  { type: "text", name: "username", placeholder: "Username" },
  { type: "email", name: "email", placeholder: "Email" },
  { type: "password", name: "password", placeholder: "Password" },
  { type: "password", name: "confPassword", placeholder: "Confirm Password" },
];

function Signup() {
  const [info, setInfo] = useState(initialInfo);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    checksession().then((username) => {
      if (username) {
        navigate("/", { replace: true });
      }
    });
  }, [navigate]);

  useEffect(() => {
    if (!loading) return;

    let toastId;
    const timer = setTimeout(() => {
      toastId = toast.info("Backend is waking up, please wait a moment...");
    }, 3000);

    return () => {
      clearTimeout(timer);
      if (toastId) toast.dismiss(toastId);
    };
  }, [loading]);

  const handleInput = (e) => {
    const { name, value } = e.target;

    setInfo((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setLoading(true);

    const { username, password, confPassword, email } = info;
    const isSignedUp = await signup(username, password, confPassword, email);

    setLoading(false);

    if (isSignedUp) {
      setInfo(initialInfo);
      navigate("/", { replace: true });
    }
  };

  return (
    <div className="px-3 py-3 md:p-4 vh-100 d-flex align-items-center justify-content-center">
      <div className="container d-flex justify-content-center align-items-center h-100">
        <div className="row justify-content-center align-items-center w-100 my-auto">
          <div className="col-12 lg:col-6 mx-auto my-auto d-flex flex-column justify-content-center align-items-center p-4 md:p-5 rounded-9 signupBox">
            <div className="d-flex align-items-center gap-2">
              <Link to="/" className="mx-auto">
                <img
                  src="/logo.svg"
                  alt="Logo"
                  className="w-5 h-5 mx-auto d-block"
                />
              </Link>

              <h1 className="fw-bold m-0">ChatAI</h1>
            </div>

            <div className="row mx-auto w-100 sm:w-75 xl:w-50 mt-2 md:mt-3 justify-content-center">
              <form
                className="d-flex flex-column justify-content-center align-items-center w-100 needs-validation"
                onSubmit={handleSubmit}
              >
                <h3 className="fw-normal text-center">Sign up</h3>

                <p className="mt-2 mb-0 text-center mutedText">
                  Already have an account?{" "}
                  <Link
                    to="/login"
                    className="text-decoration-none fw-medium goldLink"
                  >
                    Log in
                  </Link>
                </p>

                <div className="d-flex flex-column gap-3 mt-4 w-100">
                  {inputFields.map((field) => (
                    <input
                      key={field.name}
                      type={field.type}
                      name={field.name}
                      className="form-control py-2 px-3 shadow-none signupInput"
                      required
                      onChange={handleInput}
                      value={info[field.name]}
                      placeholder={field.placeholder}
                    />
                  ))}
                </div>

                <div className="mt-4 d-flex flex-column gap-2 w-100">
                  <button
                    type="submit"
                    className="btn py-2 fw-semibold border-0 signupBtn"
                    disabled={loading}
                  >
                    {loading ? "Signing up..." : "Sign up"}
                  </button>
                </div>
              </form>
            </div>

            <div className="row w-100 mt-4 pt-3 footerRow">
              <div className="d-flex flex-column sm:flex-row justify-content-between align-items-center gap-2">
                <Link to="#" className="text-decoration-none mutedText">
                  Help Centre
                </Link>
                <p className="m-0 text-center">
                  Download our mobile apps{" "}
                  <Link to="#" className="text-decoration-none goldLink">
                    iPhone
                  </Link>{" "}
                  <Link to="#" className="text-decoration-none goldLink">
                    Android
                  </Link>
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Signup;