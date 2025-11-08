import { useState } from "react";
import { signIn } from "next-auth/react";
import { useRouter } from "next/router";
import Layout from "../components/Layout/Layout";

const LoginPage = () => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const router = useRouter();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    const result = await signIn("credentials", {
      redirect: false,
      username,
      password,
    });

    if (result.error) {
      setError("Login gagal: Username atau password salah.");
    } else {
      // Arahkan ke halaman admin jika user admin
      if (username === "admin") {
        router.push("/admin");
      } else {
        router.push("/");
      }
    }
  };

  return (
    <Layout title="Login">
      <div
        className="container"
        style={{
          paddingTop: "5rem",
          paddingBottom: "5rem",
          maxWidth: "400px",
          margin: "0 auto",
          textAlign: "center",
        }}
      >
        <h1 className="text-primary" style={{ marginBottom: "2rem", fontSize: "2rem" }}>
          Login Anggota
        </h1>

        {error && <p style={{ color: "red", marginBottom: "1rem" }}>{error}</p>}

        <form
          onSubmit={handleSubmit}
          style={{
            backgroundColor: "white",
            padding: "2rem",
            borderRadius: "0.5rem",
            boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
          }}
        >
          <input
            type="text"
            placeholder="Username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            style={{
              width: "100%",
              padding: "0.75rem",
              marginBottom: "1rem",
              border: "1px solid #ddd",
              borderRadius: "0.25rem",
            }}
            required
          />
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            style={{
              width: "100%",
              padding: "0.75rem",
              marginBottom: "1.5rem",
              border: "1px solid #ddd",
              borderRadius: "0.25rem",
            }}
            required
          />
          <button type="submit" className="btn-primary" style={{ width: "100%" }}>
            Login
          </button>
        </form>

        <p style={{ marginTop: "1rem" }}>
          Belum punya akun? <a href="/register" style={{ color: "#f7a01d" }}>Daftar di sini</a>
        </p>
      </div>
    </Layout>
  );
};

export default LoginPage;
