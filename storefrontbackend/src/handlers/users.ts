import express, { Request, Response } from 'express'
import { User, UserStore } from '../models/user'
import jwt from 'jsonwebtoken'
import { TOKEN_SECRET } from '../config'
import { verifyAuthToken } from '../middleware/auth'

const store = new UserStore()

const index = async (_req: Request, res: Response) => {
  try {
    const users = await store.index()
    res.json(users)
  } catch(err) {
    res.status(400).json(err)
  }
}

const show = async (req: Request, res: Response) => {
  try {
    const user = await store.show(req.params.id as string)
    res.json(user)
  } catch(err) {
    res.status(400).json(err)
  }
}

const create = async (req: Request, res: Response) => {
  try {
    const user: User = {
      username: req.body.username,
      firstname: req.body.firstname,
      lastname: req.body.lastname,
      password: req.body.password,
    }
    const newUser = await store.create(user)
    const token = jwt.sign({ user: newUser }, TOKEN_SECRET as string)
    res.json(token)
  } catch(err) {
    res.status(400).json(err)
  }
}

const authenticate = async (req: Request, res: Response) => {
  try {
    const user = await store.authenticate(req.body.username, req.body.password)
    if (user) {
      const token = jwt.sign({ user: user }, TOKEN_SECRET as string)
      res.json(token)
    } else {
      res.status(401).json({ error: 'Authentication failed' })
    }
  } catch(err) {
    res.status(400).json(err)
  }
}

const destroy = async (req: Request, res: Response) => {
  try {
    const deleted = await store.delete(req.params.id as string)
    res.json(deleted)
  } catch(err) {
    res.status(400).json(err)
  }
}

const userRoutes = (app: express.Application) => {
  app.get('/users', verifyAuthToken, index)
  app.get('/users/:id', verifyAuthToken, show)
  app.post('/users', create)
  app.post('/users/authenticate', authenticate)
  app.delete('/users/:id', verifyAuthToken, destroy)
}

export default userRoutes
