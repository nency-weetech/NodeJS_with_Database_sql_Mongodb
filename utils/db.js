// import mongodb from "mongodb";
// let _db;

// const MongoClient = mongodb.MongoClient;

// const dbConnect = async () => {
// try {
//     const  result = await MongoClient.connect(
//       "mongodb://admin:password123@localhost:27017/shop_dummy?authSource=admin",
//     );
//     _db = result.db()
  
//     console.log('Database connected Successfully..');

// } catch (error) {
//   console.log(error);
//   throw error
// }
// };
// const getDb = () => {
//   if(_db){
//     return _db;
//   }
//   throw 'No database found';
// }


// export {dbConnect, getDb}

import mongoose from "mongoose";

const dbConnect = async () => {
try {
    const  result = await mongoose.connect(
      "mongodb://admin:password123@localhost:27017/shop_dummy?authSource=admin",
    );
  
    console.log('Database connected Successfully..');

} catch (error) {
  console.log(error);
  throw error
}
}
export {dbConnect}