import { useEffect, useState } from "react";
import ProductModel from "../../interface/models/product-model";
import ProviderModel from "../../interface/models/provider-model";
import { Home } from "./components/home";
import { SectionProducts } from "./components/products";
import { SectionProviders } from "./components/providers";
import { SectionAbout } from "./components/about";
import MainLayout from "../../components/layouts/main";
import { useSearchParams } from "react-router-dom";
import ListServiceResult from "../../interface/list-service-result";
import api from "../../services/api-client";

export default function Main() {
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const [searchParams, _] = useSearchParams();
  const section = searchParams.get("section");

  const [loadingProducts, setLoadingProducts] = useState<boolean>(false);
  const [loadingProviders, setLoadingProviders] = useState<boolean>(false);

  const [providers, setProviders] = useState<ProviderModel[]>([]);
  const [products, setProducts] = useState<ProductModel[]>([]);

  const [logos, setLogos] = useState<{ [key: string]: string }>({});
  const [photos, setPhotos] = useState<{ [key: string]: string }>({});

  const fetchProducts = async (): Promise<void> => {
    setLoadingProducts(true);

    await api
      .get<ListServiceResult<ProductModel>>("/products")
      .then(({ data }) => {
        const productsData = data.data;
        setProducts(productsData);

        const logosTemp: { [key: string]: string } = {};
        productsData.forEach((product) => {
          if (product.foto_url) {
            logosTemp[product.photo] = product.foto_url;
          }
        });

        setPhotos(logosTemp);
      })
      .finally(() => setLoadingProducts(false));
  };

  const fetchProviders = async (): Promise<void> => {
    setLoadingProviders(true);

    await api
      .get<ListServiceResult<ProviderModel>>("/providers")
      .then(({ data }) => {
        const providersData = data.data;
        setProviders(providersData);

        const logosTemp: { [key: string]: string } = {};
        providersData.forEach((provider) => {
          if (provider.logo_url) {
            logosTemp[provider.logo] = provider.logo_url;
          }
        });

        setLogos(logosTemp);
      })
      .finally(() => setLoadingProviders(false));
  };

  useEffect(() => {
    if (section) {
      setTimeout(() => {
        const element = document.getElementById(section);
        if (element) {
          element.scrollIntoView({ behavior: "smooth" });
        }
      }, 10);
    }
  }, [section]);

  useEffect(() => {
    fetchProducts();
    fetchProviders();
  }, []);

  return (
    <MainLayout contact>
      <div className="w-full overflow-x-hidden">
        <Home />

        <SectionProducts
          products={products}
          photos={photos}
          loading={loadingProducts}
        />

        <SectionProviders
          providers={providers}
          logos={logos}
          loading={loadingProviders}
        />

        <SectionAbout />
      </div>
    </MainLayout>
  );
}
