// import logo from './logo.svg';
import './App.css';
// 6a05bcdb705e4d70b2aefab7b401d764
import 'bootstrap/dist/css/bootstrap.min.css';

import React, { useState } from 'react'
import Navbar from './components/Navbar';
import News from './components/News';
import { BrowserRouter as Router, Switch, Route,} from "react-router-dom";
import LoadingBar from "react-top-loading-bar";

const App =()=> {
  const pageSize = 6;
 const apiKey = process.env.REACT_APP_NEWS_API

 const [progress, setProgress] = useState(0);
//  setProgress = (progress)=>{
//   this.setState({progress: progress})
//  }

  return (
    <div>
      <Router>
          <Navbar />
           <LoadingBar
           height={3}
        color="#f11946"
        progress={progress}
        // onLoaderFinished={() => setProgress(0)}
      />
          <Switch>

            <Route exact path="/"><News setProgress={setProgress}  apiKey={apiKey}key= "general "pageSize={pageSize} country="us" categroy="general"/></Route>
            <Route exact path="/business"><News setProgress={setProgress}apiKey={apiKey} key="business" pageSize={pageSize} country="us" category="business"/></Route>
            <Route exact path="/entertainment"><News setProgress={setProgress}apiKey={apiKey}  key="entertainment" pageSize={pageSize} country="us" category="entertainment"/></Route>
            <Route exact path="/general"><News setProgress={setProgress} apiKey={apiKey} key="general" pageSize={pageSize} country="us" category="general"/></Route>
             <Route exact path="/health"><News setProgress={setProgress} apiKey={apiKey}  key="health" pageSize={pageSize} country="us" category="health"/></Route>
            <Route exact path="/science"><News setProgress={setProgress} apiKey={apiKey} key="science" pageSize={pageSize} country="us" category="science"/></Route>
            <Route exact path="/sports"><News setProgress={setProgress} apiKey={apiKey} key="sports" pageSize={pageSize} country="us" category="sports"/></Route>
           <Route exact path="/technology"><News setProgress={setProgress} apiKey={apiKey}  key="technology" pageSize={pageSize} country="us" category="technology"/></Route>
            <Route exact path="/cricket"><News setProgress={setProgress} apiKey={apiKey}  key="cricket" pageSize={pageSize} country="world" category="cricket"/></Route>
          </Switch>
        </Router>
      </div>
    )
  }
  export default App;



