const Blog = require('../models/blog')
const User = require('../models/user')

const initialUsers = [
  {
    username:"abadinome",
    name:"namui",
    password:"naxumeros"
  },
  {
    username:"adiburai",
    name:"asdes",
    password:"naxumeros"
  },
  {
    username:"quelemnos",
    name:"que que",
    password:"ixinim"
  },
]

const initialBlogs = [
  {
    title: 'HTML is easy',
    author: 'zzzzzz',
    url: 'www.viado.com',
    likes: 12
  },
  {
    title: 'maluco beleza',
    author: 'xxxxxxx',
    url: 'www.magalzao.com',
    likes: 13
  }
]

const nonExistingId = async () => {
  const blog = new Blog({ title: 'willremovethissoon' })
  await blog.save()
  await blog.deleteOne()

  return blog._id.toString()
}

const blogsInDb = async () => {
  const blogs = await Blog.find({})
  return blogs.map(blog => blog.toJSON())
}

const usersInDb = async () => {
  const users = await User.find({})
  return users.map(user => user.toJSON())
}

module.exports = {
  initialBlogs, initialUsers, nonExistingId, blogsInDb, usersInDb
}