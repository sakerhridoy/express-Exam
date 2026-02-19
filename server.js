const express = require('express');
const getMiddleWare = require('./middleWares/getMiddleWare');
const app = express();
app.use(express.json());
const PORT = 3000;

app.get('/', getMiddleWare, (req, res) => {
  res.send('Hello')
})

app.post('/user', getMiddleWare, (req, res) => {
  let { username, email, password } = req.body;
  let errors = [];
  if (!username) {
    errors.push({
      type: 'username',
      message: 'username is require'
    });
  }
  if (!email) {
    errors.push({
      type: 'email',
      message: 'email is require',
    });
  }
  if (!password) {
    errors.push({
      type: 'password',
      message: 'password is require',
    });
  }
  res.send({
    success: errors.length === 0 ? true : false,
    message:
      errors.length === 0 ? 'Registration Success' : 'Registration Failed',
    errors: errors.length === 0 ? null : errors
  });
});

app.listen(PORT, () => {
  console.log('Server Running...');
})