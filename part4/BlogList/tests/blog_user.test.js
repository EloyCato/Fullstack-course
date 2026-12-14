const {test, after, beforeEach, describe } = require ('node:test')
const assert = require('node:assert')
const mongoose = require('mongoose')
const supertest = require('supertest')
const app = require('../app')
const User= require('../models/user')
const helper = require('./test_helper')

const api = supertest(app)

beforeEach( async () => {
    await User.deleteMany({})

    await User.insertMany(helper.initialUsers)
}) 

test('attempt at sending short username', async () => {

    const shortUser = {
        username:"as",
        password:"adiburai",
        name:"naxumeros"
    }
    await api
        .post('/api/users')
        .send(shortUser)
        .expect(400)

    const usersAtEnd = await helper.usersInDb()

    assert.strictEqual(usersAtEnd.length, helper.initialUsers.length)
})

test('attempt at sending short password', async () => {
        const shortPassword = {
        username:"naxumeros",
        password:"ad",
        name:"naxuemros"
    }
    await api
        .post('/api/users')
        .send(shortUser)
        .expect(400)

    const usersAtEnd = await helper.usersInDb()
    
    assert.strictEqual(usersAtEnd.length, helper.initialUsers.length)
})

test('attempt at sending valid user', async () => {
        const newUser = {
        username:"abadinome",
        password:"adiburai",
        name:"naxumeros"
    }
    await api
        .post('/api/users')
        .send(shortUser)
        .expect(201)
        .expect('Content-Type',/Application\/Json/)

    const usersAtEnd = await helper.usersInDb()
    
    assert.strictEqual(usersAtEnd.length, helper.initialUsers.length)
})

after(async () => {
    await mongoose.connection.close()
})