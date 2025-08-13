interface Link {
  url: string | null;
  label: string;
  active: boolean;
}

interface Meta {
  current_page: number;
  last_page: number;
}

interface Props {
  links: Link[];
  meta?: Meta | null;
  fetchPage: (page: number) => void;
}

export const Pagination = ({ links, meta, fetchPage }: Props) => {
  if (!meta || links.length === 0) return null;

  return (
    <div className="flex justify-start mt-6 flex-wrap gap-2">
      {links.map((link, index) => (
        <button
          key={index}
          disabled={!link.url}
          onClick={() => {
            if (!link.url) return;
            const url = new URL(link.url);
            const page = url.searchParams.get("page");
            if (page) fetchPage(Number(page));
          }}
          className={`px-4 py-2 rounded border ${
            !link.url
              ? "text-gray-400 border-gray-300 cursor-not-allowed bg-white"
              : link.active
              ? "bg-slate-900 text-white"
              : "bg-white text-gray-700 hover:bg-gray-100"
          }`}
          dangerouslySetInnerHTML={{ __html: link.label }}
        />
      ))}
    </div>
  );
};
