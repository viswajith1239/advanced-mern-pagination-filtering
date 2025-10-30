
import { faker } from '@faker-js/faker';
import DocumentModel from '../models/DocumentModel';
import { connectDB } from '../config/db';
import 'dotenv/config';

const MONGO = process.env.MONGO_URI || 'mongodb://localhost:27017/documentsdb';

(async () => {
  try {
    await connectDB(MONGO);
    console.log('Clearing existing documents...');
    await DocumentModel.deleteMany({});

    const tagsPool = ['payroll', 'finance', 'hr', 'engineering', 'sales', 'legal'];
    const docs: any[] = [];

    for (let i = 0; i < 1000; i++) {
      const title = faker.lorem.sentence(3);
      const content = faker.lorem.paragraph();
      const tags = faker.helpers.arrayElements(tagsPool, faker.number.int({ min: 1, max: 3 }));
      const createdAt = faker.date.past({ years: 2 });
      const amount = parseFloat(faker.finance.amount({ min: 0, max: 10000, dec: 2 }));

      docs.push({ title, content, tags, createdAt, amount });
    }

    await DocumentModel.insertMany(docs);
    console.log(' Seeded 1000 documents');
    process.exit(0);
  } catch (err) {
    console.error(' Error seeding documents:', err);
    process.exit(1);
  }
})();
