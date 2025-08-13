import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { AiOutlineDelete, AiOutlineEdit } from "react-icons/ai";
import { Link, useNavigate } from "react-router-dom";
import BreadCrumb, { Page } from "../../components/bread-crumb";
import MainLayout from "../../components/layout";
import Loading from "../../components/loadings/loading";
import ListServiceResult, { Meta } from "../../interface/list-service-result";
import apiErrorHandler, {
  getApiErrorMessage,
} from "../../services/api-error-handler";
import ServiceResult from "../../interface/service-result";
import api from "../../services/api-client";
import UserModel from "../../interface/models/user-model";
import { Pagination } from "../../components/pagination";
import { useMeStore } from "../../stores/me.store";

export default function Users() {
  const breadCrumbHistory: Page[] = [
    {
      link: "/",
      name: "Início",
    },
    {
      link: "/usuarios",
      name: "Usuários",
    },
  ];

  const navigate = useNavigate();

  const { clearUser } = useMeStore();

  const [loadingUsers, setLoadingUsers] = useState<boolean>(false);
  const [loadingDelete, setLoadingDelete] = useState<boolean>(false);

  const [users, setUsers] = useState<UserModel[]>([]);

  const [meta, setMeta] = useState<Meta | null>(null);
  const [links, setLinks] = useState<Meta["links"]>([]);
  const [currentPage, setCurrentPage] = useState<number>(1);

  const auth = sessionStorage.getItem("auth");
  const loggedUserId = auth ? JSON.parse(auth).user_id : null;

  const navigateToEditPage = (user: UserModel) => {
    navigate(`/usuarios/editar/${user.id}`);
  };

  const fetchUsers = async (page = 1): Promise<void> => {
    setLoadingUsers(true);

    await api
      .get<ListServiceResult<UserModel>>(`/users?page=${page}`)
      .then(({ data }) => {
        setUsers(data.data);

        setMeta(data.meta);
        setLinks(data.meta.links);
        setCurrentPage(data.meta.current_page);
      })
      .catch(apiErrorHandler)
      .finally(() => setLoadingUsers(false));
  };

  const deleteUsers = async (userId: string) => {
    setLoadingDelete(true);

    await toast
      .promise(api.delete<ServiceResult>(`/users`), {
        loading: "Excluindo usuário...",
        success: () => {
          if (userId === loggedUserId) {
            sessionStorage.removeItem("auth");
            navigate("/login");
          } else {
            const updatedUsers = users.filter((user) => user.id !== userId);
            setUsers(updatedUsers);
            fetchUsers(currentPage);
          }

          return "Usuário excluído com sucesso!";
        },
        error: (error) => getApiErrorMessage(error),
      })
      .finally(() => {
        setLoadingDelete(false);
        clearUser();
      });
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  return (
    <MainLayout>
      <div className="flex flex-col lg:flex-row items-center justify-center lg:justify-between mb-3">
        <BreadCrumb history={breadCrumbHistory} />
        <Link
          to="/usuarios/adicionar"
          className="rounded-full px-8 py-2 bg-slate-900 text-white hover:bg-slate-800 transition-all text-center mt-3 lg:mt-0 mb-2 lg:mb-0 w-full lg:w-[200px]"
        >
          Adicionar
        </Link>
      </div>

      {loadingUsers && <Loading centered />}

      {!loadingUsers && (
        <>
          <div className="overflow-auto rounded-lg shadow hidden md:block mt-6">
            <table className="w-full">
              <thead className="bg-gray-50 border-b-2 border-gray-200">
                <tr>
                  <th className="w-24 p-3 text-sm font-semibold tracking-wide text-left">
                    Nome
                  </th>
                  <th className="w-24 p-3 text-sm font-semibold tracking-wide text-left">
                    Email
                  </th>
                  <th className="w-24 p-3 text-sm font-semibold tracking-wide text-left">
                    Ações
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {users.map((user) => (
                  <tr className="bg-white" key={user.id}>
                    <td className="p-3 text-sm text-gray-700 whitespace-nowrap">
                      {user.name}
                    </td>
                    <td className="p-3 text-sm text-gray-700 whitespace-nowrap">
                      {user.email}
                    </td>
                    <td className="px-3 py-6 whitespace-nowrap flex items-center text-center">
                      {user.id === loggedUserId && (
                        <>
                          <AiOutlineEdit
                            className="text-blue-600 cursor-pointer"
                            onClick={() => navigateToEditPage(user)}
                            size={20}
                          />
                          <button disabled={loadingDelete}>
                            <AiOutlineDelete
                              className="text-red-600 cursor-pointer ml-2"
                              onClick={() => deleteUsers(user.id)}
                              size={20}
                            />
                          </button>
                        </>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="grid grid-cols-1 gap-4 md:hidden mt-6">
            {users.map((user) => (
              <div
                className="bg-white space-y-3 p-4 rounded-lg shadow"
                key={user.id}
              >
                <div className="flex items-center space-x-2 text-sm">
                  <span>Nome:</span>
                  <span className="text-gray-500">{user.name}</span>
                </div>
                <div className="text-sm">
                  E-mail: <span className="text-gray-700">{user.email}</span>
                </div>
                {user.id === loggedUserId && (
                  <>
                    <button
                      onClick={() => navigateToEditPage(user)}
                      className="rounded-full px-8 py-2 bg-slate-900 text-white hover:bg-slate-800 transition-all text-center mt-3 lg:mt-0 mb-2 lg:mb-0 w-full lg:w-[200px]"
                    >
                      Editar
                    </button>
                    <button
                      onClick={() => deleteUsers(user.id)}
                      className="rounded-full px-8 py-2 bg-slate-900 text-white hover:bg-slate-800 transition-all text-center mt-3 lg:mt-0 mb-2 lg:mb-0 w-full lg:w-[200px]"
                      disabled={loadingDelete}
                    >
                      Deletar
                    </button>
                  </>
                )}
              </div>
            ))}
          </div>

          {users.length > 0 && (
            <Pagination links={links} meta={meta} fetchPage={fetchUsers} />
          )}
        </>
      )}

      {!loadingUsers && users.length === 0 && (
        <div className="text-center text-gray-500 mt-5">
          Nenhum usuário encontrado
        </div>
      )}
    </MainLayout>
  );
}
