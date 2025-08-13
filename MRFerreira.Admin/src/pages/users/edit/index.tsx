import { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { SubmitHandler, useForm } from "react-hook-form";
import BreadCrumb, { Page } from "../../../components/bread-crumb";
import toast from "react-hot-toast";
import MainLayout from "../../../components/layout";
import ServiceResult from "../../../interface/service-result";
import { getApiErrorMessage } from "../../../services/api-error-handler";
import api from "../../../services/api-client";
import UserModel from "../../../interface/models/user-model";
import { HiEye, HiEyeOff } from "react-icons/hi";

interface UserField {
  name: string;
  email: string;
}

interface ChangePasswordField {
  old_password: string;
  password: string;
  password_confirmation: string;
}

export default function EditUser() {
  const { userId } = useParams<{ userId: string }>();
  const navigate = useNavigate();

  const [loading, setLoading] = useState(false);
  const [loadingUsers, setLoadingUsers] = useState(false);
  const [loadingChangePassword, setLoadingChangePassword] = useState(false);
  const [showPasswordForm, setShowPasswordForm] = useState(false);

  const [showOldPassword, setShowOldPassword] = useState(false);
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [showPasswordConfirmation, setShowPasswordConfirmation] =
    useState(false);

  const [originalUser, setOriginalUser] = useState<UserModel | null>(null);

  const { register, handleSubmit, setValue } = useForm<UserField>();
  const {
    register: registerNewPassword,
    handleSubmit: handleSubmitNewPassword,
    formState: { errors },
  } = useForm<ChangePasswordField>();

  const breadCrumbHistory: Page[] = [
    { link: "/", name: "Início" },
    { link: "/usuarios", name: "Usuários" },
    { link: `/usuarios/editar/${userId}`, name: "Editar usuário" },
  ];

  const fetchUser = async (): Promise<void> => {
    setLoadingUsers(true);

    await api
      .get<ServiceResult<UserModel>>(`/users/${userId}`)
      .then(({ data }) => {
        const user = data.data as UserModel;
        setOriginalUser(user);
        setValue("name", user.name || "");
        setValue("email", user.email || "");
      })
      .catch((error) => {
        toast.error(getApiErrorMessage(error));
      })
      .finally(() => {
        setLoadingUsers(false);
      });
  }

  const onSubmitChange: SubmitHandler<UserField> = async (data) => {
    if (!originalUser) return;

    setLoading(true);
    const formData = new FormData();
    formData.append("_method", "PATCH");
    if (data.name !== originalUser.name) formData.append("name", data.name);
    if (data.email !== originalUser.email) formData.append("email", data.email);

    await toast
      .promise(api.post(`/users`, formData), {
        loading: "Editando usuário...",
        success: () => {
          navigate("/usuarios");
          return "Usuário editado com sucesso!";
        },
        error: (error) => getApiErrorMessage(error),
      })
      .finally(() => setLoading(false));
  };

  const changePassword: SubmitHandler<ChangePasswordField> = async (data) => {
    setLoadingChangePassword(true);
    const formData = new FormData();
    formData.append("_method", "PUT");
    formData.append("old_password", data.old_password);
    formData.append("password", data.password);
    formData.append("password_confirmation", data.password_confirmation);

    await toast
      .promise(api.post(`/users/change-password`, formData), {
        loading: "Alterando senha...",
        success: () => {
          navigate("/usuarios");
          return "Senha alterada com sucesso!";
        },
        error: (error) => getApiErrorMessage(error),
      })
      .finally(() => setLoadingChangePassword(false));
  };

  useEffect(() => {
    fetchUser();
  }, [userId]);

  return (
    <MainLayout>
      <div className="mb-3">
        <BreadCrumb history={breadCrumbHistory} />
      </div>

      <form
        className="mt-8"
        onSubmit={handleSubmit(onSubmitChange)}
        encType="multipart/form-data"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-3 mb-6">
          <div className="col-span-12 lg:col-span-8">
            <label className="block mb-2 font-medium">Nome</label>
            <input
              type="text"
              id="name"
              placeholder={loadingUsers ? "..." : "Informe o nome do usuário"}
              className="w-full p-2 rounded-lg border border-gray-300"
              {...register("name")}
              disabled={loadingUsers}
            />
          </div>
          <div className="col-span-12 lg:col-span-4">
            <label className="block mb-2 font-medium">E-mail</label>
            <input
              type="email"
              id="email"
              placeholder={loadingUsers ? "..." : "Informe o e-mail do usuário"}
              className="w-full p-2 rounded-lg border border-gray-300"
              {...register("email")}
              disabled={loadingUsers}
            />
          </div>
        </div>

        <div className="flex flex-col sm:flex-row justify-end mt-8 gap-3">
          <button
            type="button"
            onClick={() => setShowPasswordForm((prev) => !prev)}
            className="w-full sm:w-auto rounded-full px-8 py-2 bg-slate-900 text-white hover:bg-slate-800 transition-all"
          >
            {showPasswordForm ? "Cancelar" : "Alterar senha"}
          </button>
          <button
            type="submit"
            className="w-full sm:w-auto rounded-full px-8 py-2 bg-slate-900 text-white hover:bg-slate-800 transition-all"
            disabled={loading}
          >
            Editar
          </button>
        </div>
      </form>

      <div
        className={`transition-all duration-500 ease-in-out overflow-hidden ${
          showPasswordForm
            ? "max-h-[1000px] opacity-100 mt-8"
            : "max-h-0 opacity-0"
        }`}
      >
        <form
          onSubmit={handleSubmitNewPassword(changePassword)}
          encType="multipart/form-data"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-3 mb-6">
            <div className="col-span-12 lg:col-span-4 relative">
              <label className="block mb-2 font-medium">Senha antiga*</label>
              <input
                type={showOldPassword ? "text" : "password"}
                id="old_password"
                placeholder="Informe sua senha antiga"
                className="w-full p-2 rounded-lg border border-gray-300 pr-10"
                {...registerNewPassword("old_password", {
                  required: "A senha antiga é obrigatória",
                })}
              />
              <button
                type="button"
                onClick={() => setShowOldPassword(!showOldPassword)}
                className="absolute right-3 top-[53px] transform -translate-y-1/2 text-gray-500 hover:text-gray-700"
              >
                {showOldPassword ? <HiEyeOff size={24} /> : <HiEye size={24} />}
              </button>
              {errors.old_password && (
                <p className="text-red-500 text-sm">
                  {errors.old_password.message}
                </p>
              )}
            </div>

            <div className="col-span-12 lg:col-span-4 relative">
              <label className="block mb-2 font-medium">Nova senha*</label>
              <input
                type={showNewPassword ? "text" : "password"}
                id="password"
                placeholder="Informe uma nova senha"
                className="w-full p-2 rounded-lg border border-gray-300 pr-10"
                {...registerNewPassword("password", {
                  required: "A senha nova é obrigatória",
                })}
              />
              <button
                type="button"
                onClick={() => setShowNewPassword(!showNewPassword)}
                className="absolute right-3 top-[53px] transform -translate-y-1/2 text-gray-500 hover:text-gray-700"
              >
                {showNewPassword ? <HiEyeOff size={24} /> : <HiEye size={24} />}
              </button>
              {errors.password && (
                <p className="text-red-500 text-sm">
                  {errors.password.message}
                </p>
              )}
            </div>

            <div className="col-span-12 lg:col-span-4 relative">
              <label className="block mb-2 font-medium">
                Confirmação de senha*
              </label>
              <input
                type={showPasswordConfirmation ? "text" : "password"}
                id="password_confirmation"
                className="w-full p-2 rounded-lg border border-gray-300 pr-10"
                placeholder="Confirme a nova senha"
                {...registerNewPassword("password_confirmation", {
                  required: "A confirmação de senha é obrigatória",
                })}
              />
              <button
                type="button"
                onClick={() =>
                  setShowPasswordConfirmation(!showPasswordConfirmation)
                }
                className="absolute right-3 top-[53px] transform -translate-y-1/2 text-gray-500 hover:text-gray-700"
              >
                {showPasswordConfirmation ? (
                  <HiEyeOff size={24} />
                ) : (
                  <HiEye size={24} />
                )}
              </button>
              {errors.password_confirmation && (
                <p className="text-red-500 text-sm">
                  {errors.password_confirmation.message}
                </p>
              )}
            </div>
          </div>

          <div className="flex justify-end mt-8">
            <button
              type="submit"
              className="w-full sm:w-auto rounded-full px-8 py-2 bg-slate-900 text-white hover:bg-slate-800 transition-all"
              disabled={loadingChangePassword}
            >
              Salvar
            </button>
          </div>
        </form>
      </div>
    </MainLayout>
  );
}
