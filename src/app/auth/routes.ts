import express from "express"
import AuthenticationController from "./controller"





const authenticationController = new AuthenticationController()

export const authRouter = express.Router()


authRouter.post('/sign-up', authenticationController.handleSignup.bind(authenticationController))