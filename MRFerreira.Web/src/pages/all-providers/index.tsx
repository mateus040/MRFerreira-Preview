import { useSearchParams } from "react-router-dom";
import MainLayout from "../../components/layouts/main";
import Loading from "../../components/loading";
import { useEffect, useState } from "react";
import ProviderModel from "../../interface/models/provider-model";
import ListServiceResult from "../../interface/list-service-result";
import api from "../../services/api-client";
import AOS from "aos";
import { ProviderCard } from "../main/components/cards/provider-card";

export default function AllProviders() {
  useEffect(() => {
    AOS.init({ duration: 1200, once: true });
  }, []);

  const [searchParams, setSearchParams] = useSearchParams();
  const searchQuery = searchParams.get("search")?.toLowerCase() || "";

  const [loading, setLoading] = useState<boolean>(false);

  const [providers, setProviders] = useState<ProviderModel[]>([]);

  const [logos, setLogos] = useState<{ [key: string]: string }>({});

  const [page, setPage] = useState<number>(1);
  const [hasMore, setHasMore] = useState<boolean>(true);

  const fetchProviders = async (
    pageToLoad: number,
    append = false
  ): Promise<void> => {
    setLoading(true);

    await api
      .get<ListServiceResult<ProviderModel>>("/providers", {
        params: {
          search: searchQuery,
          page: pageToLoad,
        },
      })
      .then(({ data }) => {
        const providersData = data.data;

        if (append) {
          setProviders((prev) => {
            const newProviders = [...prev, ...providersData];
            return newProviders;
          });
        } else {
          setProviders(providersData);
        }

        const logosTemp: { [key: string]: string } = {};
        (append ? [...providers, ...providersData] : providersData).forEach(
          (provider) => {
            if (provider.logo_url) {
              logosTemp[provider.logo] = provider.logo_url;
            }
          }
        );

        setLogos(logosTemp);

        setHasMore(data.meta.current_page < data.meta.last_page);
        setPage(data.meta.current_page);
      })
      .finally(() => setLoading(false));
  };

  const handleSearchChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const search = event.target.value;
    setSearchParams({ search });
  };

  const loadMore = () => {
    if (hasMore && !loading) {
      fetchProviders(page + 1, true);
    }
  };

  useEffect(() => {
    setPage(1);
    setHasMore(true);
    fetchProviders(1, false);
  }, [searchQuery]);

  return (
    <MainLayout contact>
      <div className="px-8 lg:px-12 py-12 container mx-auto overflow-hidden">
        <div className="mt-10">
          <p className="text-2xl sm:text-3xl font-semibold text-center">
            Todos as empresas
          </p>
          <p className="text-md mt-3 text-gray-600 text-center font-medium">
            Conheça todos as nossas empresas parceiras
          </p>
          <form className="mt-8">
            <input
              type="text"
              name="search"
              className="w-full px-4 py-2 rounded-lg bg-zinc-100 placeholder-black font-medium"
              placeholder="Pesquisar empresa"
              value={searchQuery}
              onChange={handleSearchChange}
            />
          </form>

          <div className="mt-8" data-aos="fade-left">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
              {providers.map((provider) => (
                <div
                  className="col-span-4"
                  key={provider.id}
                  data-aos="fade-left"
                >
                  <div className="col-span-4" key={provider.id}>
                    <ProviderCard
                      provider={provider}
                      logoUrl={logos[provider.logo]}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {loading && (
            <div className="flex justify-center mt-6">
              <Loading centered />
            </div>
          )}

          {!loading && hasMore && (
            <div className="flex justify-center mt-6">
              <button
                onClick={loadMore}
                className="bg-black hover:bg-zinc-950 text-white text-lg py-3 px-6 rounded-xl"
              >
                Carregar mais
              </button>
            </div>
          )}

          {!loading && providers.length === 0 && (
            <div className="flex items-center justify-center text-gray-500 text-xl">
              Nenhuma empresa encontrada.
            </div>
          )}
        </div>
      </div>
    </MainLayout>
  );
}
