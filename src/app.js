import express from 'express'
import errorHandler from '../middlewares/error.middleware.js'
import cors from 'cors'

import 'express-async-errors'

import sequelize from '../bootstrap/db.connection.js'
import redisClient from '../bootstrap/redis.connection.js'

// Routers
import productRoutes from './modules/product/api/v1/routers/productRouter.js'
import newsletterRoutes from './modules/newsletter/api/v1/routers/newsletter.routes.js'
import productCategoryRoutes from './modules/product/api/v1/routers/productCategoryRouter.js'
import outletRouter from "./modules/outlet/api/v1/routers/outletRouter.js";
import outletProductAvailabilityRouter from "./modules/outlet/api/v1/routers/outletProductAvailabilityRouter.js";
import eventRoutes from "./modules/events/api/v1/routes/eventRoutes.js"
import eventCategoryRoutes from "./modules/events/api/v1/routes/eventCategory.routes.js"
import contentRoutes from "./modules/content/api/v1/routes/contentRoutes.js"
import surveyRoutes from "./modules/survey/api/v1/routes/survey.router.js"



const app = express()

// Middlewares
app.use(cors())
app.use(express.json())

// Health Check Route
app.get('/health', async (_req, res) => {
  const redisConnected = redisClient?.isOpen

  try {
    await sequelize.authenticate();
    
    res.json({
      status: 'OK',
      redis: redisConnected ? 'connected' : 'disconnected',
      db: 'connected'
    })
  } catch (err) {
    res.status(500).json({
      status: 'FAIL',
      redis: redisConnected ? 'connected' : 'disconnected',
      db: 'disconnected'
    })
  }
})

// Routes
app.use('/api/v1/products', productRoutes)
app.use('/api/v1/surveys', surveyRoutes);
app.use('/api/v1/product-categories', productCategoryRoutes)
app.use('/api/v1/map', outletRouter);
app.use('/api/v1/events',eventRoutes)
app.use('/api/v1/event-categories', eventCategoryRoutes);
app.use('/api/v1/content', contentRoutes);
app.use('/api/v1/newsletters', newsletterRoutes);



// ✅ Mount outlet-product-availability
app.use('/api/v1/map/outlet-product-availability', outletProductAvailabilityRouter);


// Error Handling Middleware
app.use(errorHandler)

export default app
