import React, { useEffect, useState } from 'react';
import NewsItem from './NewsItem';
import Spinner from './Spinner';
import PropTypes from 'prop-types';
import InfiniteScroll from 'react-infinite-scroll-component';

const News = (props) => {
  const [articles, setArticles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);
  const [totalResults, setTotalResults] = useState(0);

  const capitalizeFirstLetter = (string) => {
    if (!string) return '';
    return string.charAt(0).toUpperCase() + string.slice(1);
  };

  const buildNewsUrl = (pageNo, pageSize) => {
    const category = props.category || 'cricket';
    const apiKey = process.env.REACT_APP_NEWS_API;
    const isLocalhost =
      window.location.hostname === 'localhost' ||
      window.location.hostname === '127.0.0.1';

    if (isLocalhost && apiKey) {
      return `https://newsapi.org/v2/everything?q=${encodeURIComponent(category)}&sortBy=publishedAt&page=${pageNo}&pageSize=${pageSize}&apiKey=${apiKey}`;
    }

    return `/api/news?q=${encodeURIComponent(category)}&sortBy=publishedAt&page=${pageNo}&pageSize=${pageSize}`;
  };

  const updateNews = async (pageNo = 1) => {
    props.setProgress?.(10);
    const pageSize = props.pageSize || 12;
    const url = buildNewsUrl(pageNo, pageSize);

    setLoading(true);
    try {
      const res = await fetch(url);
      const data = await res.json();
      props.setProgress?.(70);

      setArticles(Array.isArray(data.articles) ? data.articles : []);
      setTotalResults(data.totalResults || 0);
    } catch (err) {
      setArticles([]);
      setTotalResults(0);
    } finally {
      props.setProgress?.(100);
      setLoading(false);
    }
  };

  useEffect(() => {
    document.title = `${capitalizeFirstLetter(props.category)} - NewsMonkey`;
    setPage(1);
    updateNews(1);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [props.category]);

  const fetchMoreData = async () => {
    const nextPage = page + 1;
    setPage(nextPage);
    const pageSize = props.pageSize || 12;
    const url = buildNewsUrl(nextPage, pageSize);

    try {
      const res = await fetch(url);
      const parsedData = await res.json();
      const newArticles = Array.isArray(parsedData.articles) ? parsedData.articles : [];
      setArticles((prevArticles) => prevArticles.concat(newArticles));
      setTotalResults(parsedData.totalResults || 0);
    } catch (err) {
      // keep existing articles on load-more failure
    }
  };

  return (
    <>
      <h1 className="text-center" style={{ margin: '30px 0px', marginTop: '90px' }}>
        NewsMonkey - Top Headlines from {capitalizeFirstLetter(props.category)}
      </h1>

      {loading && <Spinner />}

      <InfiniteScroll
        dataLength={articles.length}
        next={fetchMoreData}
        hasMore={articles.length < totalResults}
        loader={<Spinner />}
      >
        <div className="container">
          <div className="row">
            {articles?.map((element, index) => {
              return (
                <div className="col-md-4" key={element.url || index}>
                  <NewsItem
                    title={element.title ? element.title : ''}
                    description={element.description ? element.description : ''}
                    imageUrl={element.urlToImage}
                    newsUrl={element.url}
                    author={element.author}
                    date={element.publishedAt}
                    source={element.source?.name}
                  />
                </div>
              );
            })}
          </div>
        </div>
      </InfiniteScroll>
    </>
  );
};

News.defaultProps = {
  country: 'us',
  pageSize: 8,
  category: 'general',
};

News.propTypes = {
  country: PropTypes.string,
  pageSize: PropTypes.number,
  category: PropTypes.string,
  apiKey: PropTypes.string,
  setProgress: PropTypes.func,
};

export default News;