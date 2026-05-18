import { Request, Response, NextFunction } from 'express'
import jwt from 'jsonwebtoken'
import { TOKEN_SECRET } from '../config'

export const verifyAuthToken = (req: Request, res: Response, next: NextFunction) => {
  try {
    const authorizationHeader = req.headers.authorization
    const token = authorizationHeader ? authorizationHeader.split(' ')[1] : ''
    jwt.verify(token, TOKEN_SECRET as string)
    next()
  } catch (error) {
    res.status(401)
    res.json('Access denied, invalid token')
    return
  }
}
