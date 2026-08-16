const mongoose = require("mongoose");
//mongo://locahost:27017/Ecommerce

const connectDatabase=()=>{
    mongoose
      .connect(process.env.DB_URI
        // ,{useNewUrlParser: true,
        // useunifiedTopology: true,
        // useCrreateIndex: true,     }
    )
      .then((data) => {
        console.log(`MongoDB connected with server: ${data.connection.host}`);
      })
      // .catch((err) => {
      //   console.log(err);
      // });
}

module.exports = connectDatabase;