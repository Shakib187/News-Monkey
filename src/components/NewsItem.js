import React from 'react'
// https://newsapi.org/v2/top-headlines?country=in&apiKey=dbe57b028aeb41e285a226a94865f7a7

const NewsItem =(props)=> {
 

     let {title,description,imageUrl,newsUrl,author,date,source} = props;
    return (
      <div className='my-3'>
        <div className="card">
          <div style={{display: 'flex', justifyContent: 'flex-end', position: 'absolute', right: '0'}}>
           <span className="badge rounded-pill bg-danger"> {source}
  
            </span>
             </div>
          {/* <img src={!imageUrl?"https://ichef.bbci.co.uk/news/1024/branded_news/4095/live/09b20f70-da4c-11f1-ad69-611c5b2ed04a.jpg":imageUrl} className="card-img-top" alt="..."/> */}
            <img
            src={!imageUrl ? "https://ichef.bbc.co.uk/news/1024/branded_news/4095/live/89b20f70-da4c-11f1-ad69-611c5b2ed04a.jpg" : imageUrl}
            onError={(e) => {
              e.currentTarget.onerror = null;
              e.currentTarget.src = "https://ichef.bbc.co.uk/news/1024/branded_news/4095/live/89b20f70-da4c-11f1-ad69-611c5b2ed04a.jpg";
            }}
            className="card-img-top"
            alt="news"
          />
          <div className="card-body">
             <h5 className="card-title">{title} </h5>
            <p className="card-text">{description}</p>
            <p className="card-text"><small className="text-muted">By {!author?"unknown":author} on{new Date(date).toGMTString()}</small></p>
            <a rel="noreferrer" href={newsUrl} target="_blank" className="btn btn-sm btn-dark">Read More</a>
          </div>
        </div> 
      </div>
    )
  
}

export default NewsItem
