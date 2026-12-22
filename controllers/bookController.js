const books = require('../models/bookModel')

// add book
exports.addBookController = async(req,res)=>{
    console.log("Inside add bokk controller");
    // get book details from req body
    const {title,author,imageURL,pages,price,discountPrice,abstract,publisher,isbn,language,category} = req.body
    const uploadImages = req.files.map(item=>item.filename)
    const sellerMail = req.payload
    console.log(title,author,imageURL,pages,price,discountPrice,abstract,publisher,isbn,language,category,uploadImages,sellerMail);
    
    // check if the book exists
    // if book already exists :send the response as denied
    // else : add book to database and send success response to client
}
