import type { ComponentType } from 'react';
import type { ReactPaginateProps } from 'react-paginate';
import ReactPaginateModule from 'react-paginate';
import css from './Pagination.module.css';

type PaginateModule = { default?: ComponentType<ReactPaginateProps> };

const ReactPaginate =
  (ReactPaginateModule as unknown as PaginateModule).default ??
  (ReactPaginateModule as unknown as ComponentType<ReactPaginateProps>);

export default function Pagination() {
  return (
    <ReactPaginate
      pageCount={5}
      pageRangeDisplayed={5}
      marginPagesDisplayed={1}
      containerClassName={css.pagination}
      activeClassName={css.active}
      nextLabel="→"
      previousLabel="←"
    />
  );
}
