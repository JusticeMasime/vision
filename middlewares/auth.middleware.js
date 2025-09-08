import axios from 'axios';
import dotenv from 'dotenv';
import logger from "./../logger/logger.js"


dotenv.config();

export const authMiddleware = async (req, res, next) => {
  try{
    const apiKey = req.headers['x-api-key'];
    const token = req.headers.authorization?.split(" ")[1];

    if (!token || !apiKey) {
        return res.status(400).json({ error: 'Auth token or API key not found!' });
    }

    // Send request to verify token
        const result = await axios.get(`${process.env.USER_SERVICE_URL}/users/verify-token`, {
            headers: {
                Authorization: `Bearer ${token}`,
                'x-api-key': apiKey
            }
           });

         if (result.status === 200) {
            req.user = result.data.user;
            req.source = result.data.source;

            next();
         }else {
            return res.status(401).json({ message: 'Authorization token invalid or expired!' });
        }
  }catch(error){
    logger.error(error);

    if (error.response) {
          return res.status(error.response.status).json({ error: error.response.data || 'Authorization error!' });
    }
    return res.status(500).json({ message: 'An error occurred!' });

  }
}