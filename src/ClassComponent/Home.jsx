import React, { Component } from 'react'
import InfiniteScroll from 'react-infinite-scroll-component';
import NewsItem from './NewsItem'

export default class Home extends Component {
  constructor() {
    super()
    this.state = {
      articles: [],
      totalResults: 0,
      page: 1
    }
  }
  async getapidata() {
    let response = await fetch(`https://newsapi.org/v2/everything?q=${this.props.search ? this.props.search : this.props.q}&pageSize=24&sortBy=publishedAt&language=${this.props.language}&apiKey=36014cd960f243a48470dea434a8f6c4`)
    response = await response.json()

    if (response.articles)
      this.setState({
        articles: response.articles.filter((x) => x.title !== "[Removed]"),
        totalResults: response.totalResults

      })


  }
  fetchData = async () => {
    this.setState({ page: this.state.page + 1 })

    let response = await fetch(`https://newsapi.org/v2/everything?q=${this.props.search ? this.props.search : this.props.q}&pageSize=12&page=${this.state.page}&sortBy=publishedAt&language=${this.props.language}&apiKey=36014cd960f243a48470dea434a8f6c4`)
    if (response.articles)
      response = await response.json()
    this.setState({ articles: this.state.articles.concat(response.articles.filter((x) => x.title !== "[Removed]"),) })





  }
  componentDidMount() {
    this.getapidata()
  }
  componentDidUpdate(oldprops) {
    if (oldprops !== this.props)
      this.getapidata()

  }
  render() {
    return (
      <>
        <div className="container-fluid my-1 text center">
          <h5 className='background text-center p-2 my-1 text-capitalize'>{this.props.search ? this.props.search : this.props.q} News Articles</h5>
          <InfiniteScroll
            dataLength={this.state.articles.length} //This is important field to render the next data
            next={this.fetchData}
            hasMore={this.state.articles.length < this.state.totalResults}
            loader={<div className='my-5 text-center '><div class="spinner-grow" role="status">
              <span className="visually-hidden">Loading...</span>
            </div></div>}
          >
            <div className="row">
              {
                this.state.articles.map((item, index) => {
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
}
