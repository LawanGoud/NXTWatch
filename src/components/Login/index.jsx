import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Cookies from "js-cookie";

import {
  LoginPage,
  LoginCard,
  Logo,
  Form,
  InputContainer,
  Label,
  Input,
  CheckboxContainer,
  LoginButton,
  ErrorMessage,
} from "./styledComponents";

const Login = () => {
  const navigate = useNavigate();

  // form state
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  // ui state
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  // if user already has jwt cookie, send them to home
  useEffect(() => {
    if (Cookies.get("jwt_token")) {
      navigate("/", { replace: true });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const onSubmitForm = async (e) => {
    e.preventDefault();
    setErrorMsg("");

    // simple client-side validation
    if (username.trim() === "" || password.trim() === "") {
      setErrorMsg("Username and Password are required");
      return;
    }

    setLoading(true);
    try {
        //   const url = "https://apis.ccbp.in/login";
         const url = "/apis/login";
      const options = {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password }),
      };

      const response = await fetch(url, options);
      const data = await response.json();

      if (response.ok) {
        // save cookie exactly with name 'jwt_token'
        Cookies.set("jwt_token", data.jwt_token, { expires: 30, path: "/" });
        // redirect to home
        navigate("/", { replace: true });
      } else {
        // API returns { status_code: 404, error_msg: "..." }
        setErrorMsg(data.error_msg || "Login failed. Try again.");
      }
    } catch (err) {
      setErrorMsg("Network error. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <LoginPage>
      <LoginCard>
        <Logo
          src="https://assets.ccbp.in/frontend/react-js/nxt-watch-logo-light-theme-img.png"
          alt="website logo"
        />

        <Form onSubmit={onSubmitForm}>
          <InputContainer>
            <Label htmlFor="username">USERNAME</Label>
            <Input
              id="username"
              data-testid="usernameInput"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="Enter username"
              autoComplete="username"
            />
          </InputContainer>

          <InputContainer>
            <Label htmlFor="password">PASSWORD</Label>
            <Input
              id="password"
              data-testid="passwordInput"
              type={showPassword ? "text" : "password"}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter password"
              autoComplete="current-password"
            />
          </InputContainer>

          <CheckboxContainer>
            <input
              id="showPwd"
              data-testid="showPassword"
              type="checkbox"
              checked={showPassword}
              onChange={() => setShowPassword((p) => !p)}
            />
            <label htmlFor="showPwd">Show Password</label>
          </CheckboxContainer>

          <LoginButton
            type="submit"
            data-testid="loginButton"
            disabled={loading}
          >
            {loading ? "Logging in..." : "Login"}
          </LoginButton>

          {errorMsg && (
            <ErrorMessage data-testid="errorMsg">*{errorMsg}</ErrorMessage>
          )}
        </Form>
      </LoginCard>
    </LoginPage>
  );
};

export default Login;
