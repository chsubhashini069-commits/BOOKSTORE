import { Helmet } from 'react-helmet-async';

const Meta = ({ title, description, keywords }) => {
  return (
    <Helmet>
      <title>{title}</title>
      <meta name='description' content={description} />
      <meta name='keyword' content={keywords} />
    </Helmet>
  );
};

Meta.defaultProps = {
  title: 'Welcome To Bookstore',
  description: 'Explore our vast collection of timeless classics and modern masterpieces.',
  keywords: 'books, reading, literature, bestsellers, classic fiction',
};

export default Meta;
