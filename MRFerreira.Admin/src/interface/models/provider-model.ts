export default interface ProviderModel {
  id: string;
  name: string;
  cnpj: string | null;
  email: string;
  phone: string | null;
  cellphone: string | null;
  logo: string;
  logo_url: string;
  catalog_url: string | null;
  address: Address;
}

interface Address {
  street: string;
  neighborhood: string;
  number: string;
  zipcode: string;
  state: string;
  city: string;
  complement: string | null;
}
