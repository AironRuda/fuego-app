interface PagiantionComponentProps {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
}

export default function PagiantionComponent({
  currentPage,
  totalPages,
  onPageChange,
}: PagiantionComponentProps) {
  const pageNumbers = Array.from({ length: totalPages }, (_, i) => i + 1);
  const isFirstPage = currentPage === 1;
  const isLastPage = currentPage === totalPages;
  return (
    <div className="flex flex-row justify-center gap-2">
      <button
        className={`px-4 py-2 cursor-pointer text-white ${isFirstPage ? "bg-gray-300 " : "bg-accent"} rounded-lg`}
        disabled={isFirstPage}
        onClick={() => onPageChange(currentPage - 1)}
      >
        Previous
      </button>
      {pageNumbers.map((page) => (
        <button
          key={page}
          className={`px-4 py-2 cursor-pointer text-white ${page === currentPage ? "bg-primary" : "bg-accent"} rounded-lg`}
          onClick={() => onPageChange(page)}
        >
          {page}
        </button>
      ))}
      <button
        className={`px-4 py-2 cursor-pointer text-white ${isLastPage ? "bg-gray-300 " : "bg-accent"} rounded-lg`}
        disabled={isLastPage}
        onClick={() => onPageChange(currentPage + 1)}
      >
        Next
      </button>
    </div>
  );
}
