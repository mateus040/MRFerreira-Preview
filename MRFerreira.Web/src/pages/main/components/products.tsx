import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";
import AOS from "aos";
import "swiper/css";
import "swiper/css/pagination";
import ProductModel from "../../../interface/models/product-model";
import { useEffect } from "react";
import Loading from "../../../components/loading";
import { ProductCard } from "./cards/product-card";

interface Props {
  products: ProductModel[];
  photos: { [key: string]: string };
  loading: boolean;
}

export const SectionProducts = ({ products, photos, loading }: Props) => {
  useEffect(() => {
    AOS.init({ duration: 1200 });
  }, []);

  return (
    <div
      className="px-8 lg:px-20 py-12 container mx-auto"
      id="produtos"
      data-aos="fade-right"
    >
      <div className="flex flex-col items-center justify-center">
        <h1 className="text-2xl sm:text-3xl font-semibold text-center">
          Conheça alguns de nossos produtos
        </h1>
        <p className="text-md mt-3 text-gray-600 font-medium">
          Fique por dentro dos últimos lançamentos
        </p>
      </div>

      {loading && (
        <div className="mt-8">
          <Loading centered />
        </div>
      )}

      {!loading && (
        <div className="mt-8" data-aos="fade-right">
          <Swiper
            className="product-slider"
            spaceBetween={30}
            loop={false}
            autoplay={{ delay: 3000, disableOnInteraction: false }}
            pagination={{ clickable: true }}
            modules={[Autoplay, Pagination]}
            initialSlide={0}
            breakpoints={{
              640: { slidesPerView: 1 },
              768: { slidesPerView: 2 },
              1024: { slidesPerView: 3 },
            }}
          >
            {products.slice(0, 5).map((product) => (
              <SwiperSlide key={product.id}>
                <ProductCard
                  product={product}
                  photoUrl={photos[product.photo]}
                />
              </SwiperSlide>
            ))}
          </Swiper>

          {!loading && products.length === 0 && (
            <div className="flex items-center justify-center text-gray-500 text-xl mt-8">
              Nenhuma produto encontrado.
            </div>
          )}
        </div>
      )}
    </div>
  );
};
