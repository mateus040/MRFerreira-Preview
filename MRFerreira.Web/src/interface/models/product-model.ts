import CategoryModel from "./category-model";
import ProviderModel from "./provider-model";

export default interface ProductModel {
  id: number;
  name: string;
  description: string;
  length: number;
  height: number;
  depth: number;
  weight: number;
  line: string;
  materials: string;
  photo: string;
  foto_url: string;
  provider: ProviderModel;
  category: CategoryModel;
}