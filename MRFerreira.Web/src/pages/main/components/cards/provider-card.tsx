import { Link } from "react-router-dom";
import ProviderModel from "../../../../interface/models/provider-model";
import formatNameForURL from "../../../../utils/formatNameForURL";

interface Props {
  provider: ProviderModel;
  logoUrl?: string;
}

export const ProviderCard = ({ provider, logoUrl }: Props) => {
  return (
    <div className="product-slider bg-white px-6 py-8 rounded-lg flex flex-col justify-between mb-8">
      <div className="flex flex-col items-center justify-center">
        <div className="hover:scale-105 transition-transform cursor-pointer">
          {logoUrl && (
            <div className="w-40 h-40 rounded-full border-2 border-gray-300 overflow-hidden bg-white shadow-lg">
              <img
                src={logoUrl}
                alt={provider.name}
                className="w-full h-full object-contain"
              />
            </div>
          )}
        </div>

        <p className="mt-4 text-lg font-semibold text-center">
          {provider.name}
        </p>
      </div>

      <div className="flex justify-center mt-8">
        <Link
          to={`/empresas/${provider.id}?empresa=${formatNameForURL(
            provider.name
          )}`}
          className="flex items-center justify-center font-medium w-[230px] border-2 border-black rounded px-8 py-2 hover:bg-black hover:text-white transition-all"
        >
          Ver catálogo
        </Link>
      </div>
    </div>
  );
};
