import { Link, useParams, useSearchParams } from "react-router-dom";
import { useEffect, useState } from "react";
import ProductModel from "../../interface/models/product-model";
import Loading from "../../components/loading";
import MainLayout from "../../components/layouts/main";
import ListServiceResult from "../../interface/list-service-result";
import api from "../../services/api-client";
import AOS from "aos";
import ServiceResult from "../../interface/service-result";
import ProviderModel from "../../interface/models/provider-model";
import { ProductCard } from "../main/components/cards/product-card";

export default function ProductsByProvider() {
  useEffect(() => {
    AOS.init({ duration: 1200, once: true });
  }, []);

  const { providerId } = useParams();
  const [searchParams, setSearchParams] = useSearchParams();
  const searchQuery = searchParams.get("search")?.toLowerCase() || "";

  const [loading, setLoading] = useState<boolean>(false);
  const [products, setProducts] = useState<ProductModel[]>([]);

  const [providerName, setProviderName] = useState<string>("");
  const [providerCatalogUrl, setProviderCatalogUrl] = useState<string>("");

  const [photos, setPhotos] = useState<{ [key: string]: string }>({});

  const [page, setPage] = useState<number>(1);
  const [hasMore, setHasMore] = useState<boolean>(true);

  const fetchProductsByProvider = async (
    pageToLoad: number,
    append = false
  ): Promise<void> => {
    setLoading(true);

    await api
      .get<ListServiceResult<ProductModel>>(
        `/providers/${providerId}/products`,
        {
          params: {
            search: searchQuery,
            page: pageToLoad,
          },
        }
      )
      .then(({ data }) => {
        const productsData = data.data;

        if (append) {
          setProducts((prev) => {
            const newProducts = [...prev, ...productsData];
            return newProducts;
          });
        } else {
          setProducts(productsData);
        }

        const logosTemp: { [key: string]: string } = {};
        (append ? [...products, ...productsData] : productsData).forEach(
          (product) => {
            if (product.foto_url) {
              logosTemp[product.photo] = product.foto_url;
            }
          }
        );

        setPhotos(logosTemp);

        setHasMore(data.meta.current_page < data.meta.last_page);
        setPage(data.meta.current_page);
      })
      .finally(() => setLoading(false));
  };

  const fetchNameAndCatalogProvider = async (): Promise<void> => {
    await api
      .get<ServiceResult<ProviderModel>>(`/providers/${providerId}`)
      .then(({ data }) => {
        setProviderName(data?.data?.name || "");
        setProviderCatalogUrl(data?.data?.catalog_url || "");
      });
  };

  const loadMore = () => {
    if (hasMore && !loading) {
      fetchProductsByProvider(page + 1, true);
    }
  };

  const handleSearchChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const search = event.target.value;
    setSearchParams({ search });
  };

  useEffect(() => {
    setPage(1);
    setHasMore(true);
    fetchProductsByProvider(1, false);
  }, [searchQuery]);

  useEffect(() => {
    fetchNameAndCatalogProvider();
  }, []);

  return (
    <MainLayout contact>
      <div className="px-8 lg:px-12 py-12 container mx-auto overflow-hidden">
        <div className="mt-10">
          <p className="mt-10 text-2xl sm:text-3xl font-semibold text-center">
            Catálogo {providerName}
          </p>
          <p className="text-md mt-3 text-gray-600 text-center font-medium">
            Veja todos os produtos de nossa empresa parceira
          </p>
          {providerCatalogUrl && (
            <Link
              to={providerCatalogUrl}
              target="_blank"
              className="text-sm mt-2 text-gray-800 flex items-center justify-center font-medium underline"
            >
              Ver catálogo oficial
            </Link>
          )}
          <form className="mt-8">
            <input
              type="text"
              name="search"
              className="w-full px-4 py-2 rounded-lg bg-zinc-100 placeholder-black font-medium"
              placeholder="Pesquisar produto"
              value={searchQuery}
              onChange={handleSearchChange}
            />
          </form>

          <div className="mt-8" data-aos="fade-left">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
              {products.map((product) => (
                <div
                  className="col-span-4"
                  key={product.id}
                  data-aos="fade-left"
                >
                  <ProductCard
                    product={product}
                    photoUrl={photos[product.photo]}
                  />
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

          {!loading && products.length === 0 && (
            <div className="flex items-center justify-center text-gray-500 text-xl">
              Nenhum produto encontrado.
            </div>
          )}
        </div>
      </div>
    </MainLayout>
  );
}
