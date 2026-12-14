import React, { useState } from 'react'
import ReactDOM from 'react-dom'
import {
  BrowserRouter as Router,
  Route,
  Switch,
} from 'react-router-dom'

import './style.css'
import Navbar from './components/navbar'
import Footer from './components/Footer'
import Preloader from './components/motion/Preloader'
import CustomCursor from './components/motion/CustomCursor'
import SmoothScroll from './components/motion/SmoothScroll'
import Home from './views/home'
import Designs from './views/designs'
import Contact from './views/contact'
import NotFound from './views/not-found'

const App = () => {
  const [preloaderDone, setPreloaderDone] = useState(false)

  return (
    <Router>
      <div className="fb-grain" aria-hidden="true" />
      <CustomCursor />
      {!preloaderDone ? <Preloader onComplete={() => setPreloaderDone(true)} /> : null}
      <SmoothScroll>
        <Navbar />
        <Switch>
          <Route exact path="/" render={(props) => <Home {...props} ready={preloaderDone} />} />
          <Route exact path="/designs" component={Designs} />
          <Route exact path="/contact" component={Contact} />
          <Route component={NotFound} />
        </Switch>
        <Footer />
      </SmoothScroll>
    </Router>
  )
}

ReactDOM.render(<App />, document.getElementById('app'))
