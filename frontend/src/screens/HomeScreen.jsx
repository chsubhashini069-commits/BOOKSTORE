import { Row, Col, Form, Button } from 'react-bootstrap';
import { useParams, useLocation, useNavigate } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { useGetBooksQuery } from '../slices/booksApiSlice';
import { Link } from 'react-router-dom';
import Book from '../components/Book';
import Loader from '../components/Loader';
import Message from '../components/Message';
import Paginate from '../components/Paginate';
import BookCarousel from '../components/BookCarousel';
import Meta from '../components/Meta';

const HomeScreen = () => {
  const { pageNumber, keyword } = useParams();
  const location = useLocation();
  const navigate = useNavigate();

  const searchParams = new URLSearchParams(location.search);
  const titleParam = searchParams.get('title') || '';
  const authorParam = searchParams.get('author') || '';
  const genreParam = searchParams.get('genre') || '';

  const [title, setTitle] = useState(titleParam);
  const [author, setAuthor] = useState(authorParam);
  const [genre, setGenre] = useState(genreParam);

  useEffect(() => {
    setTitle(titleParam);
    setAuthor(authorParam);
    setGenre(genreParam);
  }, [titleParam, authorParam, genreParam]);

  const { data, isLoading, error } = useGetBooksQuery({
    keyword,
    pageNumber,
    title: titleParam,
    author: authorParam,
    genre: genreParam,
  });

  const submitHandler = (e) => {
    e.preventDefault();
    let url = '/?';
    if (title) url += `title=${title.trim()}&`;
    if (author) url += `author=${author.trim()}&`;
    if (genre) url += `genre=${genre.trim()}&`;
    navigate(url);
  };

  return (
    <>
      {!keyword ? (
        <BookCarousel />
      ) : (
        <Link to='/' className='btn btn-light mb-4'>
          Go Back
        </Link>
      )}
      {isLoading ? (
        <Loader />
      ) : error ? (
        <Message variant='danger'>
          {error?.data?.message || error.error}
        </Message>
      ) : (
        <>
          <Meta />
          <h1>Latest Books</h1>
          
          <Form onSubmit={submitHandler} className='mb-4 d-flex align-items-center flex-wrap' style={{ gap: '10px' }}>
            <Form.Control
              type='text'
              placeholder='Filter by Title...'
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              style={{ width: '200px' }}
            />
            <Form.Control
              type='text'
              placeholder='Filter by Author...'
              value={author}
              onChange={(e) => setAuthor(e.target.value)}
              style={{ width: '200px' }}
            />
            <Form.Control
              type='text'
              placeholder='Filter by Genre...'
              value={genre}
              onChange={(e) => setGenre(e.target.value)}
              style={{ width: '200px' }}
            />
            <Button type='submit' variant='primary'>Filter</Button>
            {(titleParam || authorParam || genreParam) && (
              <Button type='button' variant='light' onClick={() => navigate('/')}>Clear Filters</Button>
            )}
          </Form>

          <Row>
            {data.books.map((book) => (
              <Col key={book._id} sm={12} md={6} lg={4} xl={3}>
                <Book book={book} />
              </Col>
            ))}
          </Row>
          <Paginate
            pages={data.pages}
            page={data.page}
            keyword={keyword ? keyword : ''}
          />
        </>
      )}
    </>
  );
};

export default HomeScreen;
