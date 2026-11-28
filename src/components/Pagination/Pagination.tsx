import type { ComponentType } from 'react';
import type { ReactPaginateProps } from 'react-paginate';
import ReactPaginateModule from 'react-paginate';
import css from './Pagination.module.css';

type PaginateModule = { default?: ComponentType<ReactPaginateProps> };

const ReactPaginate =
  (ReactPaginateModule as unknown as PaginateModule).default ??
  (ReactPaginateModule as unknown as ComponentType<ReactPaginateProps>);

interface PaginationProps {
  totalPages: number;
  currentPage: number;
  onPageChange: (page: number) => void;
}

export default function Pagination({ totalPages, currentPage, onPageChange }: PaginationProps) {
  const handlePageChange = ({ selected }: { selected: number }) => {
    onPageChange(selected + 1);
  };

  return (
    <ReactPaginate
      pageCount={totalPages}
      forcePage={currentPage - 1}
      onPageChange={handlePageChange}
      pageRangeDisplayed={5}
      marginPagesDisplayed={1}
      containerClassName={css.pagination}
      activeClassName={css.active}
      nextLabel="→"
      previousLabel="←"
    />
  );
}
