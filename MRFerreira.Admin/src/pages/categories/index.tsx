import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { AiOutlineDelete, AiOutlineEdit } from "react-icons/ai";
import { useNavigate } from "react-router-dom";
import CategoryModel from "../../interface/models/category-model";
import BreadCrumb, { Page } from "../../components/bread-crumb";
import MainLayout from "../../components/layout";
import Loading from "../../components/loadings/loading";
import ListServiceResult, { Meta } from "../../interface/list-service-result";
import apiErrorHandler, {
  getApiErrorMessage,
} from "../../services/api-error-handler";
import { SubmitHandler, useForm } from "react-hook-form";
import ServiceResult from "../../interface/service-result";
import api from "../../services/api-client";
import { Pagination } from "../../components/pagination";

interface CategoryField {
  name: string;
}

export default function Categories() {
  const breadCrumbHistory: Page[] = [
    { link: "/", name: "Início" },
    { link: "/categorias", name: "Categorias" },
  ];

  const navigate = useNavigate();

  const [loadingCategories, setLoadingCategories] = useState<boolean>(false);
  const [loadingDelete, setLoadingDelete] = useState<boolean>(false);
  const [loading, setLoading] = useState<boolean>(false);

  const [categories, setCategories] = useState<CategoryModel[]>([]);

  const [meta, setMeta] = useState<Meta | null>(null);
  const [links, setLinks] = useState<Meta["links"]>([]);
  const [currentPage, setCurrentPage] = useState<number>(1);

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<CategoryField>();

  const navigateToEditPage = (category: CategoryModel) => {
    navigate(`/categorias/editar/${category.id}`);
  };

  const fetchCategories = async (page = 1): Promise<void> => {
    setLoadingCategories(true);

    await api
      .get<ListServiceResult<CategoryModel>>(`/categories?page=${page}`)
      .then(({ data }) => {
        setCategories(data.data);

        setMeta(data.meta);
        setLinks(data.meta.links);
        setCurrentPage(data.meta.current_page);
      })
      .catch(apiErrorHandler)
      .finally(() => setLoadingCategories(false));
  };

  const deleteCategories = async (categoryId: string) => {
    setLoadingDelete(true);

    await toast
      .promise(api.delete<ServiceResult>(`/categories/${categoryId}`), {
        loading: "Excluindo categoria...",
        success: () => {
          const updatedCategories = categories.filter(
            (c) => c.id !== categoryId
          );
          setCategories(updatedCategories);
          fetchCategories(currentPage);
          return "Categoria excluída com sucesso!";
        },
        error: (error) => getApiErrorMessage(error),
      })
      .finally(() => setLoadingDelete(false));
  };

  const onSubmitChange: SubmitHandler<CategoryField> = async (data) => {
    setLoading(true);

    const formData = new FormData();
    formData.append("name", data.name);

    await toast
      .promise(api.post<ServiceResult>("/categories", formData), {
        loading: "Cadastrando categoria...",
        success: () => {
          fetchCategories(currentPage);
          reset();
          return "Categoria criada com sucesso!";
        },
        error: (error) => getApiErrorMessage(error),
      })
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    fetchCategories();
  }, []);

  return (
    <MainLayout>
      <div className="flex flex-col lg:flex-row items-center justify-center lg:justify-between mb-3">
        <BreadCrumb history={breadCrumbHistory} />
      </div>

      <form className="mt-5" onSubmit={handleSubmit(onSubmitChange)}>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-3">
          <div className="col-span-12 lg:col-span-10">
            <input
              type="text"
              id="name"
              placeholder="Informe o nome da categoria"
              className="w-full p-2 rounded-lg border border-gray-300"
              {...register("name", { required: "O nome é obrigatório" })}
            />
            {errors.name && (
              <p className="text-red-500 text-sm">{errors.name.message}</p>
            )}
          </div>

          <div className="col-span-12 lg:col-span-2 self-start">
            <button
              className="w-full px-8 py-2 flex items-center justify-center h-full bg-slate-900 text-white hover:bg-slate-800 transition-all rounded-full"
              type="submit"
              disabled={loading}
            >
              Adicionar
            </button>
          </div>
        </div>
      </form>

      {loadingCategories && <Loading centered />}

      {!loadingCategories && (
        <>
          <div className="overflow-auto rounded-lg shadow hidden md:block mt-6">
            <table className="w-full">
              <thead className="bg-gray-50 border-b-2 border-gray-200">
                <tr>
                  <th className="w-24 p-3 text-sm font-semibold tracking-wide text-left">
                    Nome
                  </th>
                  <th className="w-24 p-3 text-sm font-semibold tracking-wide text-left">
                    Ações
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {categories.map((category) => (
                  <tr className="bg-white" key={category.id}>
                    <td className="p-3 text-sm text-gray-700 whitespace-nowrap">
                      {category.name}
                    </td>
                    <td className="px-3 py-6 whitespace-nowrap flex items-center text-center">
                      <AiOutlineEdit
                        className="text-blue-600 cursor-pointer"
                        onClick={() => navigateToEditPage(category)}
                        size={20}
                      />
                      <button disabled={loadingDelete}>
                        <AiOutlineDelete
                          className="text-red-600 cursor-pointer ml-2"
                          onClick={() => deleteCategories(category.id)}
                          size={20}
                        />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="grid grid-cols-1 gap-4 md:hidden mt-6">
            {categories.map((category) => (
              <div
                className="bg-white space-y-3 p-4 rounded-lg shadow"
                key={category.id}
              >
                <div className="flex items-center space-x-2 text-sm">
                  <span>Nome:</span>
                  <span className="text-gray-500">{category.name}</span>
                </div>
                <button
                  onClick={() => navigateToEditPage(category)}
                  className="rounded-full px-8 py-2 bg-slate-900 text-white hover:bg-slate-800 transition-all text-center mt-3 lg:mt-0 mb-2 lg:mb-0 w-full lg:w-[200px]"
                >
                  Editar
                </button>
                <button
                  onClick={() => deleteCategories(category.id)}
                  className="rounded-full px-8 py-2 bg-slate-900 text-white hover:bg-slate-800 transition-all text-center mt-3 lg:mt-0 mb-2 lg:mb-0 w-full lg:w-[200px]"
                  disabled={loadingDelete}
                >
                  Deletar
                </button>
              </div>
            ))}
          </div>

          {categories.length > 0 && (
            <Pagination links={links} meta={meta} fetchPage={fetchCategories} />
          )}
        </>
      )}

      {!loadingCategories && categories.length === 0 && (
        <div className="text-center text-gray-500 mt-5">
          Nenhuma categoria encontrada
        </div>
      )}
    </MainLayout>
  );
}
