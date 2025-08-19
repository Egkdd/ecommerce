interface PaginationProps {
  totalPosts: number;
  postsPerPage: number;
  currentPage: number;
  onPageChange: (page: number) => void;
}

export default function Pagination({
  totalPosts,
  postsPerPage,
  currentPage,
  onPageChange,
}: PaginationProps) {
  const totalPages = Math.ceil(totalPosts / postsPerPage);

  if (totalPages <= 1) return null;

  const pageNumbers = Array.from({ length: totalPages }, (_, i) => i + 1);

  return (
    <div className="flex justify-center mt-8 space-x-3">
      {pageNumbers.map((page) => (
        <button
          key={page}
          onClick={() => onPageChange(page)}
          className={`px-4 py-2 rounded-md text-md font-medium transition duration-200 border cursor-pointer
            ${
              page === currentPage
                ? "bg-[#629584] text-white hover:bg-[#4a766e]"
                : "border border-[#629584] text-[#629584] hover:bg-[#E2F1E7]"
            }`}
        >
          {page}
        </button>
      ))}
    </div>
  );
}
