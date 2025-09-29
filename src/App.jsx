import Header from "./components/Header"
import Footer from "./components/Footer"
import CreatePost from "./components/CreatePost"
import SlideBar from "./components/SlideBar"
import PostList from "./components/PostList"

import "bootstrap/dist/css/bootstrap.min.css"
import './App.css'
import { useState } from "react"
import PostListProvider from "./store/post-list-store"

function App() {
  

  const [selectedTab, setSlectedTab] = useState("Home");

  return (

    <PostListProvider>
    
      <div className="app-container">
          <SlideBar selectedTab={selectedTab} setSlectedTab={setSlectedTab}></SlideBar>
          <div className="content">
            <Header></Header>
           {selectedTab === "Home" ? <PostList /> : <CreatePost />}
            <Footer></Footer>
          </div>
      </div>
      
    </PostListProvider>
    
      
  )
}

export default App
