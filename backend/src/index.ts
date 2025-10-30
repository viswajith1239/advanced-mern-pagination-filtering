import 'dotenv/config';
import express from 'express';
import morgan from 'morgan';
import cors from 'cors';
import { connectDB } from './config/db';
import documentsRoute from './routes/document';

const app = express();
app.use(express.json());
app.use(morgan('dev'));
app.use(cors());

app.use('/api/documents', documentsRoute);

const PORT = process.env.PORT || 5000;
const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/documentsdb';

connectDB(MONGO_URI).then(() => {
  app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
  });
});
