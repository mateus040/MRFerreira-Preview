import { useState } from "react";
import toast from "react-hot-toast";
import { SubmitHandler, useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";
import MainLayout from "../../../components/layout";
import BreadCrumb, { Page } from "../../../components/bread-crumb";
import ServiceResult from "../../../interface/service-result";
import api from "../../../services/api-client";
import { getApiErrorMessage } from "../../../services/api-error-handler";
import { HiEye, HiEyeOff } from "react-icons/hi";

interface UserField {
  name: string;
  email: string;
  password: string;
}

export default function CreateUser() {
  const breadCrumbHistory: Page[] = [
    {
      link: "/",
      name: "Início",
    },
    {
      link: "/usuarios",
      name: "Usuários",
    },
    {
      link: "/usuarios/adicionar",
      name: "Adicionar usuários",
    },
  ];

  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<UserField>();

  const [loading, setLoading] = useState<boolean>(false);

  const [showPassword, setShowPassword] = useState<boolean>(false);

  const onSubmitChange: SubmitHandler<UserField> = async (data) => {
    setLoading(true);

    const formData = new FormData();
    formData.append("name", data.name);
    formData.append("email", data.email);
    formData.append("password", data.password);

    await toast
      .promise(api.post<ServiceResult>("/users", formData), {
        loading: "Cadastrando usuário...",
        success: () => {
          navigate("/usuarios");
          return "Usuário criado com sucesso!";
        },
        error: (error) => getApiErrorMessage(error),
      })
      .finally(() => {
        setLoading(false);
      });
  };

  return (
    <MainLayout>
      <div className="mb-3">
        <BreadCrumb history={breadCrumbHistory} />
      </div>

      <p className="font-medium text-slate-600 mt-8">
        Campos com (*) são obrigatórios
      </p>

      <form onSubmit={handleSubmit(onSubmitChange)} className="mt-3">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-3 mb-6">
          <div className="col-span-12">
            <label className="block mb-2 font-medium">Nome*</label>
            <input
              type="text"
              id="name"
              placeholder="Informe o nome do usuário"
              className="w-full p-2 rounded-lg border border-gray-300"
              {...register("name", { required: "O nome é obrigatório" })}
            />
            {errors.name && (
              <p className="text-red-500 text-sm">{errors.name.message}</p>
            )}
          </div>
          <div className="col-span-12 lg:col-span-6">
            <label className="block mb-2 font-medium">E-mail*</label>
            <input
              type="email"
              id="name"
              placeholder="Informe o e-mail do usuário"
              className="w-full p-2 rounded-lg border border-gray-300"
              {...register("email", { required: "O e-mail é obrigatório" })}
            />
            {errors.email && (
              <p className="text-red-500 text-sm">{errors.email.message}</p>
            )}
          </div>
          <div className="col-span-12 lg:col-span-6 relative">
            <label className="block mb-2 font-medium">Senha*</label>
            <input
              type={showPassword ? "text" : "password"}
              id="password"
              placeholder="Informe a senha de acesso"
              className="w-full p-2 rounded-lg border border-gray-300 pr-10"
              {...register("password", { required: "A senha é obrigatória" })}
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-3 top-[53px] transform -translate-y-1/2 text-gray-500 hover:text-gray-700"
              tabIndex={-1}
              aria-label={showPassword ? "Ocultar senha" : "Mostrar senha"}
            >
              {showPassword ? <HiEyeOff size={24} /> : <HiEye size={24} />}
            </button>
            {errors.password && (
              <p className="text-red-500 text-sm">{errors.password.message}</p>
            )}
          </div>
        </div>
        <div className="flex justify-end mt-8">
          <button
            type="submit"
            className="w-full sm:w-auto rounded-full px-8 py-2 bg-slate-900 text-white hover:bg-slate-800 transition-all"
            disabled={loading}
          >
            Cadastrar
          </button>
        </div>
      </form>
    </MainLayout>
  );
}
