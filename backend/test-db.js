import mongoose from 'mongoose';
import dotenv from 'dotenv';

dotenv.config();

// Test direct MongoDB connection and data insertion
const testData = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('✅ Connected to MongoDB Atlas');

    // Test creating a simple document
    const testSchema = new mongoose.Schema({
      name: String,
      timestamp: { type: Date, default: Date.now }
    });
    
    const TestModel = mongoose.model('Test', testSchema);
    
    const testDoc = new TestModel({
      name: 'Test Document ' + new Date().toISOString()
    });
    
    await testDoc.save();
    console.log('✅ Test document saved successfully');
    
    // Count documents
    const count = await TestModel.countDocuments();
    console.log(`✅ Total test documents: ${count}`);
    
    // Find all documents
    const docs = await TestModel.find({});
    console.log('✅ Found documents:', docs.map(d => ({ id: d._id, name: d.name, timestamp: d.timestamp })));
    
    await mongoose.disconnect();
    console.log('✅ Disconnected from MongoDB');
    
  } catch (error) {
    console.error('❌ Error:', error.message);
  }
};

testData();
