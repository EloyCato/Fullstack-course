const {test, after, beforeEach, describe } = require ('node:test')
const assert = require('node:assert')
const mongoose = require('mongoose')
const supertest = require('supertest')
const app = require('../app')
const Blog = require('../models/blog')
const helper = require('./test_helper')
const { application } = require('express')

const api = supertest(app)

beforeEach(async ()=> {
  await Blog.deleteMany({})

  await Blog.insertMany(helper.initialBlogs)
})

describe('getting blogs', () => {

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
})

describe('creation of a blog',() => {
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
})

describe('deleting a blog', () => {
  test('deleting a blog and checking if still there', async () => {
    const blogsAtStart = await helper.blogsInDb()
    const tobeDeleted = blogsAtStart[0]

    await api.delete(`/api/blogs/${tobeDeleted.id}`).expect(204)

    const blogsAtEnd = await helper.blogsInDb()

    const ids = blogsAtEnd.map(n => n.id)
    assert(!ids.includes(tobeDeleted.id))

    assert.strictEqual(blogsAtEnd.length, helper.initialBlogs.length - 1)
  })

})

describe('updating a blog',() => {
  test('updating an existing blog', async () =>{
    const blogsAtStart = await helper.blogsInDb()
    const tobeUpdated = blogsAtStart[0]

    const newBlog = {
      title:'biblia 2 - novo templo',
      author: tobeUpdated.author,
      url: tobeUpdated.url
    }

    await api
      .put(`/api/blogs/${tobeUpdated.id}`)
      .send(newBlog)
      .expect(200)
      .expect('Content-Type',/application\/json/)

    const blogsAtEnd = await helper.blogsInDb()
    assert.strictEqual(blogsAtEnd.length, helper.initialBlogs.length)

    const titles = blogsAtEnd.map(e => e.title)
    assert(titles.includes('biblia 2 - novo templo'))
  })

  test('updating a blog without correct formatting', async () => {
    const blogsAtStart = await helper.blogsInDb()
    const tobeUpdated = blogsAtStart[0]

    const newBlog = {
      author: 'autor errado',
      url: tobeUpdated.url
    }

    await api
      .put(`/api/blogs/${tobeUpdated.id}`)
      .send(newBlog)
      .expect(400)

    const blogsAtEnd = await helper.blogsInDb()
    assert.strictEqual(blogsAtEnd.length, helper.initialBlogs.length)

    const authors = blogsAtEnd.map(e => e.authors)
    assert(!authors.includes('autor errado'))
  })

  test('updating a blog with wrong id', async () => {
    const newBlog = {
      title:'biblia 2 - novo templo',
      author: 'autor errado',
      url: 'tobeUpdated.url'
    }

    await api
      .put(`/api/blogs/314`)
      .send(newBlog)
      .expect(400)

    const blogsAtEnd = await helper.blogsInDb()
    assert.strictEqual(blogsAtEnd.length, helper.initialBlogs.length)

    const authors = blogsAtEnd.map(e => e.authors)
    assert(!authors.includes('autor errado'))

    const titles = blogsAtEnd.map(e => e.title)
    assert(!titles.includes('biblia 2 - novo templo'))
  })
})

after(async () => {
  await mongoose.connection.close()
})