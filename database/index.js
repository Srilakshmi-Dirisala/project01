const mongoose = require('mongoose');


const mongoUri = process.env.MONGO_URI;;

const connectToMongoDB = async () => {
    try {
        const connection = await mongoose.connect(mongoUri, {
            // useNewUrlParser: true,
            // useUnifiedTopology: true,
        });
        console.log('Connected to MongoDB');
        return connection;
    } catch (err) {
        console.error('MongoDB Connection Failed! Error: ', err);
        throw err;
    }
};

module.exports = {
    connectToMongoDB,
};
