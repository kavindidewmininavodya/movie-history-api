const register = async (req, res) => {
    
    res.json({message: "User registration successful!"}); //send a JSON response with a message indicating successful registration

}

export { register }