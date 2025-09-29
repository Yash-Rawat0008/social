import { useContext } from "react"
import Post from "./Post"
import WelcomeMsg from "./Welcome"
import { PostList as PostListData} from "../store/post-list-store"

const PostList = () => {

    const {postList , addInitialPosts} = useContext(PostListData);
    console.log(postList);

    const handleGetPostClick = () => {
        fetch('https://dummyjson.com/posts')
        .then(res => res.json())
        .then(data => {
            addInitialPosts(data.posts);
        });
    } 

    return <>

        {
            postList.length === 0 && <WelcomeMsg onGetPostClick={handleGetPostClick}></WelcomeMsg>
        }
        {postList.map((post) => (
            <Post key={post.id} post={post} />
        ))};

    </>
}

export default PostList