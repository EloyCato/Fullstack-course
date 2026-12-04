const dummy = (blogs) => {
  
    return 1
}

const totalLikes = (blogs) => {
    let likesAmount = 0

    blogs.forEach(blog =>  likesAmount = blog.likes + likesAmount )
    return likesAmount
}

const favoriteBlog = (blogs) => {
    let indexOfFavorite = 0

    for( let i =0; i< blogs.length; i++){
        if(blogs[i].likes > blogs[indexOfFavorite].likes){
            indexOfFavorite = i 
        }
    }
    return blogs[indexOfFavorite]
}

const mostBlogs = (blogs) => {
    let listOfAuthors = []
    for(let i=0; i< blogs.length; i++){
        if(!listOfAuthors.find((nameInList) => nameInList.author===(blogs[i].author))){
            const toAddtoList = blogs.filter((blog) => blog.author===(blogs[i].author))
            listOfAuthors.push({
                author: toAddtoList[0].author,
                blogs: toAddtoList.length
            })
        }
    }
    console.log(listOfAuthors)
    let indexOfMostBlogs = 0
    for(let j=0; j<listOfAuthors.length;j++){
        if(listOfAuthors[j].blogs > listOfAuthors[indexOfMostBlogs].blogs){
            indexOfMostBlogs = j
        }
    }

    return listOfAuthors[indexOfMostBlogs]
}

const mostLikes = (blogs) => {
let listOfAuthors = []

for(let i=0; i< blogs.length; i++){
        if(!listOfAuthors.find((nameInList) => nameInList.author === (blogs[i].author))){
            const toAddtoList = blogs.filter((blog) => blog.author === (blogs[i].author))

            const sum = (initialValue, adding) => {
                return initialValue + adding
            }

            let likes = 0

            toAddtoList.forEach( (author) => likes = sum(likes,author.likes))

            listOfAuthors.push({
                author: toAddtoList[0].author,
                likes: likes
            })
        }
    }

    let indexOfMostLikes = 0

    for(let j=0; j<listOfAuthors.length;j++){
        if(listOfAuthors[j].likes > listOfAuthors[indexOfMostLikes].likes){
            indexOfMostLikes = j
        }
    }

    return listOfAuthors[indexOfMostLikes]
}

module.exports = {
  dummy,
  totalLikes,
  favoriteBlog,
  mostBlogs,
  mostLikes
}