import { Swiper, SwiperSlide } from "swiper/react";
import AOS from "aos";
import "swiper/css";
import ProviderModel from "../../../interface/models/provider-model";
import { useEffect } from "react";
import Loading from "../../../components/loading";
import { ProviderCard } from "./cards/provider-card";
import { Autoplay, Pagination } from "swiper/modules";

interface Props {
  providers: ProviderModel[];
  logos: { [key: string]: string };
  loading: boolean;
}

export const SectionProviders = ({ providers, logos, loading }: Props) => {
  useEffect(() => {
    AOS.init({ duration: 1200 });
  }, []);

  return (
    <div
      className="px-8 lg:px-20 py-12 container mx-auto"
      id="empresas"
      data-aos="fade-left"
    >
      <div className="flex flex-col items-center justify-center">
        <h1 className="text-2xl sm:text-3xl font-semibold text-center">
          Veja nossas empresas parceiras
        </h1>
        <p className="text-md text-center mt-3 text-gray-600 font-medium">
          Conheça as empresa que fazem parte de nosso trabalho
        </p>
      </div>

      {loading && (
        <div className="mt-8">
          <Loading centered />
        </div>
      )}

      {!loading && (
        <div className="mt-8" data-aos="fade-left">
          <Swiper
            className="empresa-slider"
            spaceBetween={30}
            loop={false}
            autoplay={{ delay: 3000, disableOnInteraction: false }}
            pagination={{ clickable: true }}
            modules={[Autoplay, Pagination]}
            initialSlide={0}
            breakpoints={{
              640: {
                slidesPerView: 1,
              },
              768: {
                slidesPerView: 2,
              },
              1024: {
                slidesPerView: 3,
              },
            }}
          >
            {providers.map((provider) => (
              <SwiperSlide key={provider.id}>
                <ProviderCard
                  provider={provider}
                  logoUrl={logos[provider.logo]}
                />
              </SwiperSlide>
            ))}
          </Swiper>

          {!loading && providers.length === 0 && (
            <div className="flex items-center justify-center text-gray-500 text-xl mt-8">
              Nenhuma empresa encontrado.
            </div>
          )}
        </div>
      )}
    </div>
  );
};
