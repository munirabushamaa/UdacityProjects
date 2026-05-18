import express, { Request, Response } from 'express'
import { Order, OrderStore } from '../models/order'
import { verifyAuthToken } from '../middleware/auth'

const store = new OrderStore()

const index = async (_req: Request, res: Response) => {
  try {
    const orders = await store.index()
    res.json(orders)
  } catch(err) {
    res.status(400).json(err)
  }
}

const show = async (req: Request, res: Response) => {
  try {
    const order = await store.show(req.params.id as string)
    res.json(order)
  } catch(err) {
    res.status(400).json(err)
  }
}

const create = async (req: Request, res: Response) => {
  try {
    const order: Order = {
      status: req.body.status || 'active',
      user_id: req.body.user_id,
    }
    const newOrder = await store.create(order)
    res.json(newOrder)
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

const addProduct = async (req: Request, res: Response) => {
  try {
    const orderId = req.params.id as string
    const productId = req.body.productId
    const quantity = parseInt(req.body.quantity)
    
    const addedProduct = await store.addProduct(quantity, orderId, productId)
    res.json(addedProduct)
  } catch(err) {
    res.status(400).json(err)
  }
}

const orderRoutes = (app: express.Application) => {
  app.get('/orders', verifyAuthToken, index)
  app.get('/orders/:id', verifyAuthToken, show)
  app.post('/orders', verifyAuthToken, create)
  app.delete('/orders/:id', verifyAuthToken, destroy)
  app.post('/orders/:id/products', verifyAuthToken, addProduct)
}

export default orderRoutes
