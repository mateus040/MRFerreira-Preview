import { useEffect, useState } from "react";
import ProductModel from "../../interface/models/product-model";
import { Link, useParams } from "react-router-dom";
import Loading from "../../components/loading";
import { FaWhatsapp } from "react-icons/fa6";
import MainLayout from "../../components/layouts/main";
import ServiceResult from "../../interface/service-result";
import api from "../../services/api-client";
import AOS from "aos";
import formatNameForURL from "../../utils/formatNameForURL";

export default function ProductInfo() {
  useEffect(() => {
    AOS.init({ duration: 800 });
  }, []);

  const { productId } = useParams();

  const [loading, setLoading] = useState<boolean>(false);
  const [productInfo, setProductInfo] = useState<ProductModel>();
  const [imageUrl, setImageUrl] = useState<string | null>(null);

  const fetchProductInfo = async (): Promise<void> => {
    setLoading(true);

    await api
      .get<ServiceResult<ProductModel>>(`/products/${productId}`)
      .then(({ data }) => {
        setProductInfo(data.data as ProductModel);
        setImageUrl(data.data?.foto_url || null);
      })
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    fetchProductInfo();
  }, []);

  const whatsappMessage = productInfo
    ? `Olá! Gostaria de saber mais informações sobre o produto ${
        productInfo.name
      }. Link do produto: ${
        import.meta.env.VITE_APP_URL
      }/produtos/${productId}?produto=${formatNameForURL(productInfo.name)}`
    : "";

  return (
    <MainLayout contact>
      {loading && <Loading centered className="mt-28" />}

      {!loading && productInfo && (
        <div className="bg-white">
          <div
            className="px-8 lg:px-12 py-12 mt-10 container mx-auto"
            data-aos="zoom-in"
          >
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
              <div className="col-span-6 flex items-center justify-center lg:-ms-10">
                <div className="relative hover:scale-105 transition-transform cursor-pointer">
                  {imageUrl && (
                    <img src={imageUrl} className="h-80 object-contain" />
                  )}

                  {productInfo?.provider.logo_url && (
                    <div className="absolute bottom-2 -right-3 w-16 h-16 rounded-full border-2 border-gray-300 overflow-hidden bg-white shadow-lg">
                      <img
                        src={productInfo.provider.logo_url}
                        alt={productInfo.provider.name}
                        className="w-full h-full object-contain"
                      />
                    </div>
                  )}
                </div>
              </div>

              <div className="col-span-6">
                <p className="text-sm mb-5 font-medium text-zinc-700 tracking-wider">
                  Home / {productInfo.category.name}
                </p>
                <p className="text-4xl font-bold uppercase mb-1">
                  {productInfo?.name}
                </p>
                <span className="text-sm uppercase font-medium">
                  {productInfo.provider.name}
                </span>
                {productInfo.line && (
                  <p className="mt-6 font-bold text-lg">
                    Linha:{" "}
                    <span className="font-normal">{productInfo?.line}</span>
                  </p>
                )}
                <p className="mt-6 mb-2 text-lg tracking-widest font-bold uppercase">
                  Detalhes do produto
                </p>
                <span className="text-base font-normal">
                  {productInfo?.description}
                </span>
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-2 mt-5">
                  {productInfo?.height && (
                    <div className="col-span-6">
                      <p className="font-bold">
                        Altura:{" "}
                        <span className="font-normal">
                          {productInfo?.height}
                        </span>
                      </p>
                    </div>
                  )}
                  {productInfo.length && (
                    <div className="col-span-6">
                      <p className="font-bold mt-3 lg:mt-0">
                        Comprimento:{" "}
                        <span className="font-normal">
                          {productInfo?.length}
                        </span>
                      </p>
                    </div>
                  )}
                  {productInfo?.depth && (
                    <div className="col-span-6">
                      <p className="font-bold mt-3 lg:mt-0">
                        Profundidade:{" "}
                        <span className="font-normal">
                          {productInfo?.depth}
                        </span>
                      </p>
                    </div>
                  )}
                  {productInfo?.weight && (
                    <div className="col-span-6">
                      <p className="font-bold mt-3 lg:mt-0">
                        Peso suportado:{" "}
                        <span className="font-normal">
                          {productInfo?.weight}
                        </span>
                      </p>
                    </div>
                  )}
                </div>
                <Link
                  to={`https://api.whatsapp.com/send?phone=${import.meta.env.VITE_WHATSAPP_NUMBER}&text=${encodeURIComponent(
                    whatsappMessage
                  )}`}
                  target="_blank"
                  className="w-full flex items-center justify-center mt-6 bg-[#25d366] hover:bg-[#1d9148] text-white text-lg py-3 px-6 rounded-xl text-center transition-all"
                >
                  <FaWhatsapp size={24} />
                  <span className="mx-8 font-medium">Saiba mais!</span>
                </Link>
              </div>
            </div>

            {productInfo?.materials && (
              <>
                <p className="mt-12 text-xl tracking-widest font-bold uppercase">
                  Materiais
                </p>

                <p className="mt-3">{productInfo?.materials}</p>
              </>
            )}

            {productInfo?.provider.catalog_url && (
              <div className="flex flex-col items-center justify-center mt-16">
                <p className="font-semibold text-base text-center">
                  Aproveite e conheça também o catálogo de nossa empresa
                  parceira!
                </p>

                <Link
                  to={productInfo?.provider.catalog_url}
                  target="_blank"
                  className="w-full lg:w-[290px] mt-4 text-center bg-black hover:bg-zinc-950 text-white text-lg py-3 px-6 rounded-xl transition-all"
                >
                  <span className="text-center font-medium">
                    Ver catálogo oficial
                  </span>
                </Link>
              </div>
            )}
          </div>
        </div>
      )}

      {!loading && !productInfo && (
        <div className="flex items-center justify-center text-gray-500 text-xl mt-28">
          Informações do produto não encontradas.
        </div>
      )}
    </MainLayout>
  );
}
