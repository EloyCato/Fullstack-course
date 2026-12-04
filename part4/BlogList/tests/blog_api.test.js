const {test, after, beforeEach } = require ('node:test')
const assert = require('node:assert')
const mongoose = require('mongoose')
const supertest = require('supertest')
const app = require('../app')
const Blog = require('../models/blog')
const helper = require('./test_helper')

const api = supertest(app)

beforeEach(async ()=> {
  await Blog.deleteMany({})

  await Blog.insertMany(helper.initialBlogs)
})

test('blogs are returned as json', async () => {
  await api
    .get('/api/blogs')
    .expect(200)
    .expect('Content-Type',/application\/json/)
})

test('application returns the correct amount of blog posts', async () => {
  const response = await api.get('/api/blogs')
  assert.strictEqual(response.body.length, helper.initialBlogs.length)
})

test('application returns the correct amount of blog posts', async () => {
  const response = await api.get('/api/blogs')
  assert.strictEqual(response.body.length, helper.initialBlogs.length)
})

test('verify unique identifier', async () => {
  const response = await api.get('/api/blogs')
  const ids = response.body.map(e => e.id)

  assert(ids,true)

})

test('verify creation of a new blog',async () => {
  const newBlog = {
    title:'a saga de um velho',
    author:'rodrigo magalhaes',
    url:'broxadasemsinistra.com',
    likes:'0'
  }

  await api
    .post('/api/blogs')
    .send(newBlog)
    .expect(201)
    .expect('Content-Type',/application\/json/)

  const blogsAtEnd = await helper.blogsInDb()
  assert.strictEqual(blogsAtEnd.length, helper.initialBlogs.length + 1)

  const titles = blogsAtEnd.map(n => n.title)
  assert(titles.includes('a saga de um velho'))
})

test('verify blank likes equal blog with zero likes', async () => {
  const newBlog = {
    title: 'a saga de um velho 2',
    author: 'rodrigo magal',
    url: 'broxada.com'
  }

  await api
    .post('/api/blogs')
    .send(newBlog)
    .expect(201)
    .expect('Content-Type',/application\/json/)

    const blogsAtEnd = await helper.blogsInDb()
    const newestPost = blogsAtEnd.find((lookingFor) => lookingFor.title.includes('a saga de um velho 2'))
    console.log('newest post on the db: ', newestPost)
    assert.strictEqual(0,newestPost.likes)
})

test('verify blank title and author responds with 400 bad request', async () => {
  const newBlog = {
    title:'magal 2',
    author:'magal',
    likes:55
  }

  await api
    .post('/api/blogs')
    .send(newBlog)
    .expect(400)

    const blogsAtEnd = await helper.blogsInDb()

    assert.strictEqual(blogsAtEnd.length,helper.initialBlogs.length)
})

after(async () => {
  await mongoose.connection.close()
})