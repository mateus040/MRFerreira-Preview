import { Link } from "react-router-dom";
import ProductModel from "../../../../interface/models/product-model";
import formatNameForURL from "../../../../utils/formatNameForURL";

interface Props {
  product: ProductModel;
  photoUrl?: string;
}

export const ProductCard = ({ product, photoUrl }: Props) => {
  return (
    <Link
      to={`/produtos/${product.id}?produto=${formatNameForURL(product.name)}`}
    >
      <div className="product-slider px-6 py-8 rounded-lg flex flex-col justify-between mb-8">
        <div className="flex flex-col justify-center">
          <div className="relative hover:scale-105 transition-transform cursor-pointer">
            {photoUrl && (
              <img src={photoUrl} className="h-72 object-contain mx-auto" />
            )}

            {product.provider.logo_url && (
              <div className="absolute bottom-2 right-2 w-14 h-14 rounded-full border-2 border-gray-300 overflow-hidden bg-white shadow-lg">
                <img
                  src={product.provider.logo_url}
                  alt={product.provider.name}
                  className="w-full h-full object-contain"
                />
              </div>
            )}
          </div>

          <div className="w-28 h-[2px] bg-black mt-8"></div>

          <p className="mt-4 text-lg font-semibold uppercase">{product.name}</p>
          <p className="mt-1 text-sm font-medium">{product.provider.name}</p>
        </div>
      </div>
    </Link>
  );
};
