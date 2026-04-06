import { Pagination } from 'react-bootstrap';
import { useNavigate, useLocation } from 'react-router-dom';

const Paginate = ({ pages, page, isAdmin = false, keyword = '', isProfile = false, isOrderList = false }) => {
  const navigate = useNavigate();
  const location = useLocation();

  const handleNavigate = (url) => {
    // If we're on a search route for books, keep the search query
    // parameters so we don't lose the filters
    const searchParams = (!isAdmin && !isProfile && !isOrderList) ? location.search : '';
    navigate(url + searchParams);
  };
  return (
    pages > 1 && (
      <Pagination>
        {[...Array(pages).keys()].map((x) => {
          let url = '';
          if (isProfile) {
            url = `/profile/page/${x + 1}`;
          } else if (isOrderList) {
            url = keyword ? `/admin/orderlist/search/${keyword}/page/${x + 1}` : `/admin/orderlist/page/${x + 1}`;
          } else if (isAdmin) {
            url = `/admin/booklist/${x + 1}`;
          } else {
            url = keyword ? `/search/${keyword}/page/${x + 1}` : `/page/${x + 1}`;
          }
          return (
            <Pagination.Item
              key={x + 1}
              active={x + 1 === page}
              onClick={() => handleNavigate(url)}
              style={{ cursor: 'pointer' }}
            >
              {x + 1}
            </Pagination.Item>
          );
        })}
      </Pagination>
    )
  );
};

export default Paginate;
