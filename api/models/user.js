var mongoose = require('mongoose');
var bcrypt = require('bcrypt');

var UserSchema = new mongoose.Schema({
  email: {
    type: String,
    unique: true,
    required: true,
    trim: true
  },
  username: {
    type: String,
    unique: true,
    required: true,
    trim: true
  },
  password: {
    type: String,
    required: true,
  },
  passwordConf: {
    type: String,
    required: true,
  },
  aboutMe:{
    type: String,
    required: true
  },
  bookmarks: [{
    name: {
      type: String
    },
    category: {
      type: String
    },
  imageUrl:{
    type: String,
    required: true
  },
  apiId:{
    type: String,
    required:true
  },

  }],
  receipe: [{
    name: {
      type: String
    },
    category: {
      type: String
    }


  }]
});

//authenticate input against database
UserSchema.statics.authenticate = async function (email, password) {
  try {
    const user = await User.findOne({ email: email });
    if (!user) {
      return null;
    }
    const result = await bcrypt.compare(password, user.password);
    if (result === true) {
      return user;
    } else {
      return null;
    }
  } catch (err) {
    throw err;
  }
}

//hashing a password before saving it to the database
UserSchema.pre('save', async function (next) {
  var user = this;
  try {
    const hash = await bcrypt.hash(user.password, 10);
    user.password = hash;
    next();
  } catch (err) {
    return next(err);
  }
});


var User = mongoose.model('User', UserSchema);
module.exports = User;

