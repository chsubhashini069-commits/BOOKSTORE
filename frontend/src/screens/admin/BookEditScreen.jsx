import { useState, useEffect } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { Form, Button } from 'react-bootstrap';
import Message from '../../components/Message';
import Loader from '../../components/Loader';
import FormContainer from '../../components/FormContainer';
import { toast } from 'react-toastify';
import {
  useGetBookDetailsQuery,
  useUpdateBookMutation,
  useUploadBookImageMutation,
} from '../../slices/booksApiSlice';

const BookEditScreen = () => {
  const { id: bookId } = useParams();

  const [title, setTitle] = useState('');
  const [price, setPrice] = useState(0);
  const [bookCoverImage, setBookCoverImage] = useState('');
  const [author, setAuthor] = useState('');
  const [genre, setGenre] = useState('');
  const [countInStock, setCountInStock] = useState(0);
  const [description, setDescription] = useState('');
  const [ISBN, setISBN] = useState('');
  const [publisher, setPublisher] = useState('');
  const [publishedDate, setPublishedDate] = useState('');
  const [language, setLanguage] = useState('');
  const [pages, setPages] = useState(0);

  const {
    data: book,
    isLoading,
    refetch,
    error,
  } = useGetBookDetailsQuery(bookId);

  const [updateBook, { isLoading: loadingUpdate }] =
    useUpdateBookMutation();

  const [uploadBookImage, { isLoading: loadingUpload }] =
    useUploadBookImageMutation();

  const navigate = useNavigate();

  const submitHandler = async (e) => {
    e.preventDefault();
    try {
      await updateBook({
        bookId,
        title,
        price,
        bookCoverImage,
        author,
        genre,
        description,
        countInStock,
        ISBN,
        publisher,
        publishedDate,
        language,
        pages,
      }).unwrap(); // NOTE: here we need to unwrap the Promise to catch any rejection in our catch block
      toast.success('Book updated');
      refetch();
      navigate('/admin/booklist');
    } catch (err) {
      toast.error(err?.data?.message || err.error);
    }
  };

  useEffect(() => {
    if (book) {
      setTitle(book.title);
      setPrice(book.price);
      setBookCoverImage(book.bookCoverImage);
      setAuthor(book.author);
      setGenre(book.genre);
      setCountInStock(book.countInStock);
      setDescription(book.description);
      setISBN(book.ISBN);
      setPublisher(book.publisher);
      setPublishedDate(book.publishedDate);
      setLanguage(book.language);
      setPages(book.pages);
    }
  }, [book]);

  const uploadFileHandler = async (e) => {
    const formData = new FormData();
    formData.append('image', e.target.files[0]);
    try {
      const res = await uploadBookImage(formData).unwrap();
      toast.success(res.message);
      setBookCoverImage(res.image);
    } catch (err) {
      toast.error(err?.data?.message || err.error);
    }
  };

  return (
    <>
      <Link to='/admin/booklist' className='btn btn-light my-3'>
        Go Back
      </Link>
      <FormContainer>
        <h1>Edit Book</h1>
        {loadingUpdate && <Loader />}
        {isLoading ? (
          <Loader />
        ) : error ? (
          <Message variant='danger'>{error.data.message}</Message>
        ) : (
          <Form onSubmit={submitHandler}>
            <Form.Group controlId='name'>
              <Form.Label>Title</Form.Label>
              <Form.Control
                type='name'
                placeholder='Enter title'
                value={title}
                onChange={(e) => setTitle(e.target.value)}
              ></Form.Control>
            </Form.Group>

            <Form.Group controlId='price'>
              <Form.Label>Price</Form.Label>
              <Form.Control
                type='number'
                placeholder='Enter price'
                value={price}
                onChange={(e) => setPrice(e.target.value)}
              ></Form.Control>
            </Form.Group>

            <Form.Group controlId='image'>
              <Form.Label>Book Cover Image URL</Form.Label>
              <Form.Control
                type='text'
                placeholder='Enter image url'
                value={bookCoverImage}
                onChange={(e) => setBookCoverImage(e.target.value)}
              ></Form.Control>
              <Form.Control
                label='Choose File'
                onChange={uploadFileHandler}
                type='file'
              ></Form.Control>
              {loadingUpload && <Loader />}
            </Form.Group>

            <Form.Group controlId='author'>
              <Form.Label>Author</Form.Label>
              <Form.Control
                type='text'
                placeholder='Enter author'
                value={author}
                onChange={(e) => setAuthor(e.target.value)}
              ></Form.Control>
            </Form.Group>

            <Form.Group controlId='countInStock'>
              <Form.Label>Count In Stock</Form.Label>
              <Form.Control
                type='number'
                placeholder='Enter countInStock'
                value={countInStock}
                onChange={(e) => setCountInStock(e.target.value)}
              ></Form.Control>
            </Form.Group>

            <Form.Group controlId='genre'>
              <Form.Label>Genre</Form.Label>
              <Form.Control
                type='text'
                placeholder='Enter genre'
                value={genre}
                onChange={(e) => setGenre(e.target.value)}
              ></Form.Control>
            </Form.Group>

            <Form.Group controlId='description'>
              <Form.Label>Description</Form.Label>
              <Form.Control
                type='text'
                placeholder='Enter description'
                value={description}
                onChange={(e) => setDescription(e.target.value)}
              ></Form.Control>
            </Form.Group>

            <Form.Group controlId='ISBN'>
              <Form.Label>ISBN</Form.Label>
              <Form.Control
                type='text'
                placeholder='Enter ISBN'
                value={ISBN}
                onChange={(e) => setISBN(e.target.value)}
              ></Form.Control>
            </Form.Group>

            <Form.Group controlId='publisher'>
              <Form.Label>Publisher</Form.Label>
              <Form.Control
                type='text'
                placeholder='Enter publisher'
                value={publisher}
                onChange={(e) => setPublisher(e.target.value)}
              ></Form.Control>
            </Form.Group>

            <Form.Group controlId='publishedDate'>
              <Form.Label>Published Date</Form.Label>
              <Form.Control
                type='text'
                placeholder='Enter published date (YYYY-MM-DD)'
                value={publishedDate}
                onChange={(e) => setPublishedDate(e.target.value)}
              ></Form.Control>
            </Form.Group>

            <Form.Group controlId='language'>
              <Form.Label>Language</Form.Label>
              <Form.Control
                type='text'
                placeholder='Enter language'
                value={language}
                onChange={(e) => setLanguage(e.target.value)}
              ></Form.Control>
            </Form.Group>

            <Form.Group controlId='pages'>
              <Form.Label>Pages</Form.Label>
              <Form.Control
                type='number'
                placeholder='Enter number of pages'
                value={pages}
                onChange={(e) => setPages(e.target.value)}
              ></Form.Control>
            </Form.Group>

            <Button
              type='submit'
              variant='primary'
              style={{ marginTop: '1rem' }}
            >
              Update
            </Button>
          </Form>
        )}
      </FormContainer>
    </>
  );
};

export default BookEditScreen;
