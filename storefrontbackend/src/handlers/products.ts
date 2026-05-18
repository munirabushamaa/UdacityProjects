import express, { Request, Response } from 'express'
import { Product, ProductStore } from '../models/product'
import { verifyAuthToken } from '../middleware/auth'

const store = new ProductStore()

const index = async (_req: Request, res: Response) => {
  try {
    const products = await store.index()
    res.json(products)
  } catch(err) {
    res.status(400).json(err)
  }
}

const show = async (req: Request, res: Response) => {
  try {
    const product = await store.show(req.params.id as string)
    res.json(product)
  } catch(err) {
    res.status(400).json(err)
  }
}

const create = async (req: Request, res: Response) => {
  try {
    const product: Product = {
      name: req.body.name,
      price: req.body.price,
    }
    const newProduct = await store.create(product)
    res.json(newProduct)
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

const productRoutes = (app: express.Application) => {
  app.get('/products', index)
  app.get('/products/:id', show)
  app.post('/products', verifyAuthToken, create)
  app.delete('/products/:id', verifyAuthToken, destroy)
}

export default productRoutes
