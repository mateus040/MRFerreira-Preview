import { useState } from "react";
import { SubmitHandler, useForm } from "react-hook-form";
import { FaEnvelope, FaPhoneAlt } from "react-icons/fa";
import { IoLocationSharp } from "react-icons/io5";
import api from "../../../services/api-client";
import { getApiErrorMessage } from "../../../services/api-error-handler";
import { formatPhoneNumber } from "../../../utils/formatPhoneNumber";

interface EmailPostArgs {
  nome: string;
  email: string;
  descricao: string;
}

export const SectionContact = () => {
  const [loading, setLoading] = useState<boolean>(false);

  const [successMessage, setSuccessMessage] = useState<string | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<EmailPostArgs>();

  const onSubmit: SubmitHandler<EmailPostArgs> = async (
    data
  ): Promise<void> => {
    setLoading(true);

    const args: EmailPostArgs = { ...data };

    api
      .post("/send-email", args)
      .then(() => {
        setSuccessMessage(
          "E-mail enviado com sucesso! Em breve entraremos em contato."
        );
        reset();
      })
      .catch((error) => {
        setErrorMessage(getApiErrorMessage(error));
      })
      .finally(() => {
        setLoading(false);
      });
  };

  return (
    <div className="px-8 lg:px-12 py-12 container mx-auto" id="contato">
      <div className="flex flex-col items-center justify-center">
        <h1 className="text-2xl sm:text-3xl font-semibold text-center">
          Entre em contato conosco
        </h1>
        <p className="text-md text-center font-medium mt-3 text-gray-600">
          Nos envie um e-mail para saber mais sobre nossos produtos
        </p>
      </div>

      <div className="bg-[#e6e5e5] rounded-2xl p-8 lg:p-12 mt-14 shadow-md">
        <div className="block lg:flex items-center justify-between">
          <div className="flex items-start justify-start mb-8 lg:mt-0">
            <div className="bg-black p-5 rounded-md">
              <IoLocationSharp className="text-white text-3xl" />
            </div>
            <div className="mx-4">
              <p className="font-bold text-lg">Endereço</p>
              <p className="text-sm font-medium break-all">Jaú - São Paulo</p>
            </div>
          </div>
          <div className="flex items-start justify-start mb-8 lg:mt-0">
            <div className="bg-black p-5 rounded-md">
              <FaPhoneAlt className="text-white text-3xl" />
            </div>
            <div className="mx-4">
              <p className="font-bold text-lg">Telefone</p>
              <p className="text-sm font-medium break-all">{formatPhoneNumber(import.meta.env.VITE_WHATSAPP_NUMBER)}</p>
            </div>
          </div>
          <div className="flex items-start lg:items-center justify-start lg:justify-center mb-8 lg:mt-0">
            <div className="bg-black p-5 rounded-md">
              <FaEnvelope className="text-white text-3xl" />
            </div>
            <div className="mx-4">
              <p className="font-bold text-lg">E-mails</p>
              <p className="text-sm font-medium break-all">
                {import.meta.env.VITE_EMAIL_PRIMARY}
              </p>
              <p className="text-sm font-medium break-all">{import.meta.env.VITE_EMAIL_SECONDARY}</p>
            </div>
          </div>
        </div>

        <form className="w-full mt-3" onSubmit={handleSubmit(onSubmit)}>
          <input
            type="text"
            id="nome"
            {...register("nome", { required: "O nome é obrigatório" })}
            placeholder="Digite seu nome"
            className={`bg-white w-full rounded-md p-3 mb-6 ${
              errors.nome ? "border border-red-500" : ""
            }`}
          />
          {errors.nome && (
            <p className="text-red-500 text-sm mt-0">{errors.nome.message}</p>
          )}

          <input
            type="email"
            id="email"
            {...register("email", { required: "O e-mail é obrigatório" })}
            placeholder="Digite seu e-mail"
            className={`bg-white w-full rounded-md p-3 mb-6 ${
              errors.email ? "border border-red-500" : ""
            }`}
          />
          {errors.email && (
            <p className="text-red-500 text-sm">{errors.email.message}</p>
          )}

          <textarea
            id="descricao"
            placeholder="Digite a descrição"
            {...register("descricao", {
              required: "A descrição é obrigatória",
            })}
            rows={10}
            className={`bg-white w-full rounded-md p-3 mb-6 ${
              errors.descricao ? "border border-red-500" : ""
            }`}
          />
          {errors.descricao && (
            <p className="text-red-500 text-sm">{errors.descricao.message}</p>
          )}

          {successMessage && (
            <p className="text-green-600 font-semibold mb-4">
              {successMessage}
            </p>
          )}

          {errorMessage && (
            <p className="text-red-600 font-semibold mb-4">{errorMessage}</p>
          )}

          <div className="flex justify-end mt-4">
            <button
              type="submit"
              className="border-2 border-black rounded px-8 py-2 font-medium hover:bg-black hover:text-white transition-all flex items-center justify-center"
              disabled={loading}
            >
              {loading ? "Enviando..." : "Enviar"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
