import React, { useEffect, useState } from 'react'
import InfiniteScroll from 'react-infinite-scroll-component';
import NewsItem from './NewsItem'
import { useLocation } from 'react-router-dom';

export default function Home(props) {
  let [articles, setArticles] = useState([])
  let [totalResults, setTotalResults] = useState(0)
  let [page, setPage] = useState(1)
  let [q, setQ] = useState("")

  let search = useLocation().search

  async function getAPIData(q) {
    let response = await fetch(`https://newsapi.org/v2/everything?q=${q ? q : "All"}&pageSize=24&sortBy=publishedAt&language=${props.language}&apiKey=36014cd960f243a48470dea434a8f6c4`)
    response = await response.json()

    if (response.articles) {
      setArticles(response.articles.filter((x) => x.title !== "[Removed]"))
      setTotalResults(response.totalResults)
    }

  }

  async function fetchData() {
    setPage(page + 1)

    let response = await fetch(`https://newsapi.org/v2/everything?q=${q ? q : "All"}&pageSize=24&page=${page}&sortBy=publishedAt&language=${props.language}&apiKey=36014cd960f243a48470dea434a8f6c4`)
    response = await response.json()
    if (response.articles)

      setArticles(articles.concat(response.articles.filter((x) => x.title !== "[Removed]")))
  }
  useEffect(() => {
    let query = new URLSearchParams(search)
    getAPIData(query.get("q"))
    setQ(query.get("q"))

  }, [props, search])


  return (
    <>
      <div className="container-fluid my-1 text center">
        <h5 className='background text-center p-2 my-1 text-capitalize'>{q ? q : "All"} News Articles</h5>
        <InfiniteScroll
          dataLength={articles.length}
          next={fetchData}
          hasMore={articles.length < totalResults}
          loader={<div className='my-5 text-center '><div class="spinner-grow" role="status">
            <span className="visually-hidden">Loading...</span>
          </div></div>}
        >
          <div className="row">
            {
              articles.map((item, index) => {
                return <NewsItem key={index}
                  source={item.source.name}
                  title={item.title}
                  description={item.description}
                  url={item.url}
                  pic={item.urlToImage}
                  date={item.publishedAt}


                />


              })
            }
          </div>
        </InfiniteScroll>
      </div>
    </>
  )
}

