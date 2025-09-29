const WelcomeMsg = ({onGetPostClick}) => {
    return <center className="welcomeMsg">
                 <h1 >There are no POST</h1>
                 <button type="button" onClick={onGetPostClick} className="btn btn-primary">
                    Get Post form server
                 </button>
            </center>
}

export default WelcomeMsg;