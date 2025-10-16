var express = require('express');
var router = express.Router();
var User = require('../models/user');
var path = require('path');
var id;
// GET route for reading data
router.get('/', function (req, res, next) {
  if (req.session && req.session.userId) {
    return res.redirect("http://localhost:4200/profile");
  } else {
    return res.sendFile(path.join(__dirname, '../../src/index.html'));
  }
});

// GET route to check login status
router.get('/checklogin', function (req, res, next) {
  if (req.session && req.session.userId) {
    res.json({ 
      loggedIn: true, 
      userId: req.session.userId,
      message: 'User is logged in' 
    });
  } else {
    res.json({ 
      loggedIn: false, 
      message: 'User is not logged in' 
    });
  }
});


//POST route for updating data
router.post('/', async function (req, res, next) {
  // confirm that user typed same password twice
  if (req.body.password !== req.body.passwordConf) {
    var err = new Error('Passwords do not match.');
    err.status = 400;
    res.send("passwords dont match");
    return res.redirect("http://localhost:4200/passworddonotmatch");
  }
  

  if (req.body.email &&
    req.body.username &&
    req.body.password &&
    req.body.passwordConf &&
    req.body.aboutMe  ) {

    var userData = {
      email: req.body.email,
      username: req.body.username,
      password: req.body.password,
      passwordConf: req.body.passwordConf,
      aboutMe: req.body.aboutMe,
      
    }

    try {
      const user = await User.create(userData);
      req.session.userId = user._id;
      id = user._id;
      return res.redirect("http://localhost:4200/login");
    } catch (error) {
      return next(error);
    }

  } else if (req.body.logemail && req.body.logpassword) {
    try {
      const user = await User.authenticate(req.body.logemail, req.body.logpassword);
      if (!user) {
        var err = new Error('Wrong email or password.');
        err.status = 401;
        return res.redirect("http://localhost:4200/wrong-email-or-password");
      } else {
        req.session.userId = user._id;
        id = user._id;
        return res.redirect("http://localhost:4200/profile");
      }
    } catch (error) {
      var err = new Error('Wrong email or password.');
      err.status = 401;
      return res.redirect("http://localhost:4200/wrong-email-or-password");
    }
  } else {
    var err = new Error('All fields required.');
    err.status = 400;
    return res.redirect("http://localhost:4200/allfieldrequired");
  }
})

// GET route after registering
router.get('/profile', async function (req, res, next) {
  console.log('hit get profile!');
  try {
    // Check if session exists
    if (!req.session || !req.session.userId) {
      console.log('No session found, using id variable');
      if (!id) {
        return res.status(401).json({ error: 'Not logged in', loggedIn: false });
      }
    }
    
    const userId = req.session?.userId || id;
    const user = await User.findById(userId);
    
    if (user) {
      if (req.session) {
        req.session.userId = user._id;
      }
      console.log('User found, returning data');
      return res.json(user);
    } else {
      console.log('User not found');
      return res.status(404).json({ error: 'User not found', loggedIn: false });
    }
  } catch (error) {
    console.error('Error in /profile:', error);
    return res.status(500).json({ error: error.message, loggedIn: false });
  }
});

// GET route after registering
router.get('/bookmark', async function (req, res, next) {
  console.log('hit get profile!');
  try {
    const user = await User.findById(req.session.userId);
    if (user) {
      req.session.userId = user._id;
      id = user._id;
      console.log('hit get profile!');
      //return res.send(' <center><p> '+user.bookmarks +'<br>'+ user.email+'</p></center>');
      return res.send(' <center><p> '+user.username +'<br>'+ user.email+'</p></center>');
    } else {
      return next(new Error('User not found'));
    }
  } catch (error) {
    return next(error);
  }
});

// GET route after bookmarking receipe
router.post('/update', async function (req, res, next) {
  try {
    const user = await User.findById(req.session.userId);
    if (!user) {
      var err = new Error('Not authorized! Go back!');
      err.status = 400;
      return res.redirect("http://localhost:4200/notauthorized");
    } else {

      var userData = {
        email: req.body.email,
        username: req.body.username,
        password: user.password,
        passwordConf: user.passwordConf,
        aboutMe: req.body.aboutMe,
        bookmarks: user.bookmarks,
        receipe: user.receipe
      }

      const updatedUser = await User.findByIdAndUpdate(req.session.userId, userData, { new: true });
      console.log('updated user!!');
      req.session.userId = updatedUser._id;
      id = updatedUser._id;
      return res.redirect("http://localhost:4200/profile");
    }
  } catch (error) {
    return next(error);
  }
});

// GET route after removing bookmarking receipe
router.post('/remove', async function (req, res, next) {
  try {
    const user = await User.findById(req.session.userId);
    if (!user) {
      var err = new Error('Not authorized! Go back!');
      err.status = 400;
      return res.redirect("http://localhost:4200/notauthorized");
    } else {
      console.log('req.body.name');
      console.log(req.body.name);
      console.log(user.bookmarks);
      var bookmarkData = {
          name: req.body.name,
          category: req.body.cat
      }
      user.bookmarks.pop(bookmarkData);
      console.log(user.bookmarks);

      var userData = {
        email: user.email,
        username: user.username,
        password: user.password,
        passwordConf: user.passwordConf,
        aboutMe: req.body.aboutMe,
        bookmarks: user.bookmarks,
        receipe: user.receipe
      }

      const updatedUser = await User.findByIdAndUpdate(req.session.userId, userData, { new: true });
      console.log('removed bookm!!');
      req.session.userId = updatedUser._id;
      id = updatedUser._id;
      return res.redirect("http://localhost:4200/bookmarkwall");
    }
  } catch (error) {
    return next(error);
  }
});

// GET route after bookmarking receipe
router.post('/add', async function (req, res, next) {
  try {
    const user = await User.findById(req.session.userId);
    if (!user) {
      // If AJAX request, send JSON error
      if (req.xhr || req.headers.accept.indexOf('json') > -1) {
        return res.status(401).json({ error: 'Not authorized! Please log in.' });
      }
      // Otherwise, redirect for normal form
      return res.redirect("http://localhost:4200/notauthorized");
    } else {
      console.log('req.body.name');
      console.log(req.body.name);
      console.log(user.bookmarks);
      var bookmarkData = {
          name: req.body.name,
          category: req.body.cat,
          imageUrl: req.body.imageUrl,
           apiId : req.body.apiId
      }
      user.bookmarks.push(bookmarkData);
      console.log(user.bookmarks);

      var userData = {
        email: user.email,
        username: user.username,
        password: user.password,
        passwordConf: user.passwordConf,
        bookmarks: user.bookmarks,
        receipe: user.receipe
      }

      const updatedUser = await User.findByIdAndUpdate(req.session.userId, userData, { new: true });
      console.log('updated bookm!!');
      req.session.userId = updatedUser._id;
      id = updatedUser._id;
      // If AJAX request, send JSON success
      if (req.xhr || req.headers.accept.indexOf('json') > -1) {
        return res.json({ success: true, message: 'Bookmark added!' });
      }
      // Otherwise, redirect for normal form
      return res.redirect("http://localhost:4200/bookmarkwall");
    }
  } catch (error) {
    // If AJAX request, send JSON error
    if (req.xhr || req.headers.accept.indexOf('json') > -1) {
      return res.status(500).json({ error: error.message });
    }
    return next(error);
  }
});


// GET route after adding own receipe
router.post('/addReceipe', async function (req, res, next) {
  try {
    const user = await User.findById(req.session.userId);
    if (!user) {
      var err = new Error('Not authorized! Go back!');
      err.status = 400;
      return res.redirect("http://localhost:4200/notauthorized");
    } else {
      console.log('req.body.name');
      console.log(req.body.name);
      console.log(user.bookmarks);
      var bookmarkData = {
          name: req.body.name,
          category: req.body.cat
      }
      user.receipe.push(bookmarkData);
      console.log(user.bookmarks);

      var userData = {
        email: user.email,
        username: user.username,
        password: user.password,
        passwordConf: user.passwordConf,
        bookmarks: user.bookmarks,
        receipe: user.receipe
      }

      const updatedUser = await User.findByIdAndUpdate(req.session.userId, userData, { new: true });
      console.log('updated bookm!!');
      req.session.userId = updatedUser._id;
      return res.redirect("http://localhost:4200/");
    }
  } catch (error) {
    return next(error);
  }
});

// GET route after deleting own receipe
router.post('/deleteReceipe', async function (req, res, next) {
  try {
    const user = await User.findById(req.session.userId);
    if (!user) {
      var err = new Error('Not authorized! Go back!');
      err.status = 400;
      return res.redirect("http://localhost:4200/notauthorized");
    } else {
      // console.log('req.body.name');
      // console.log(req.body.name);
      // console.log(user.bookmarks);
      var bookmarkData = {
          name: req.body.name,
          category: req.body.cat
      }
      user.receipe.pop(bookmarkData);
      console.log(user.bookmarks);

      var userData = {
        email: user.email,
        username: user.username,
        password: user.password,
        passwordConf: user.passwordConf,
        bookmarks: user.bookmarks,
        receipe: user.receipe
      }

      const updatedUser = await User.findByIdAndUpdate(req.session.userId, userData, { new: true });
      console.log('updated bookm!!');
      req.session.userId = updatedUser._id;
      return res.redirect("http://localhost:4200/");
    }
  } catch (error) {
    return next(error);
  }
});

// GET for logout logout
router.get('/logout', function (req, res, next) {
  if (req.session) {
    // delete session object
    req.session.destroy(function (err) {
      if (err) {
        return next(err);
      } else {
        return res.redirect("http://localhost:4200/");
      }
    });
  }
});

module.exports = router;