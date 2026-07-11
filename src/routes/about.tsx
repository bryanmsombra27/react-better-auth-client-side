import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useState, type SubmitEvent } from "react";
import { authClient } from "../lib/auth-client";

export const Route = createFileRoute("/about")({
  component: About,
});

function About() {
  const [loading, setLoading] = useState<boolean>(false);
  const navigate = useNavigate();

  const handleLoginSubmit = async (e: SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    const name = e.target.username.value;
    const email = e.target.email.value;
    const password = e.target.password.value;
    await authClient.signUp.email(
      {
        email,
        name,
        password,
        phone: "1234567891",
        last_name: "koso",
        role_id: "21de9e6b-9f75-4ce1-b2f5-8b146e19b353",
      } as any,
      {
        onSuccess: () => {
          navigate({ href: "/", replace: true });
        },
        onError: (ctx) => {
          console.log(ctx);
          alert("Hubo un error en el registro");
        },
      },
    );
  };

  return (
    <form
      className="p-2"
      onSubmit={(e) => handleLoginSubmit(e)}
    >
      <div className="form-group flex flex-col">
        <label
          htmlFor="username"
          className="text-lg "
        >
          Nombre:
        </label>
        <input
          className="p-3 rounded-2xl  border-2 border-gray-400"
          type="text"
          id="username"
          placeholder="Jhon Doe"
        />
      </div>
      <div className="form-group flex flex-col">
        <label
          htmlFor="email"
          className="text-lg "
        >
          Email:
        </label>
        <input
          className="p-3 rounded-2xl  border-2 border-gray-400"
          type="email"
          id="email"
          placeholder="test@test.com"
        />
      </div>
      <div className="form-group flex flex-col">
        <label
          htmlFor="password"
          className="text-lg "
        >
          Contraseña:
        </label>
        <input
          className="p-3 rounded-2xl  border-2 border-gray-400"
          type="password"
          id="password"
          placeholder="*****"
        />
      </div>

      <input
        className={`p-2 rounded-lg cursor-pointer w-full mt-5 bg-cyan-400 hover:bg-cyan-500 text-white ${loading && "pointer-events-none bg-gray-100 cursor-not-allowed"} `}
        type="submit"
        value="Iniciar sesión"
        disabled={loading}
      />
    </form>
  );
}
