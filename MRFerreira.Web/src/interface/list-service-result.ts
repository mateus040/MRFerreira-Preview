export default interface ListServiceResult<T> {
  data: Array<T>;
  links?: Links;
  meta: Meta;
}

export interface Links {
  first: string;
  last: string;
  prev: string | null;
  next: string | null;
}

export interface Meta {
  current_page: number;
  from: number;
  last_page: number;
  links: Array<{
    label: string;
    active: boolean;
    url: string | null;
  }>;
  path: string;
  per_page: number;
  to: number;
  total: number;
}
