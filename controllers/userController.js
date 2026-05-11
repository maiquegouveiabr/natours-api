const fs = require('fs');

const users = JSON.parse(
  fs.readFileSync(`${__dirname}/../dev-data/data/users.json`),
);

exports.checkID = (req, res, next, val) => {
  const user = users.find((el) => el._id === val);
  if (!user) {
    return res.status(404).json({
      status: 'fail',
      message: 'Invalid ID',
    });
  }
  req.params.user = user;
  next();
};

exports.getAllUsers = (req, res) => {
  res.status(200).json({
    status: 'success',
    results: users.length,
    data: {
      users,
    },
  });
};

exports.createUser = (req, res) => {
  res.status(201).json({
    status: 'success',
    data: {
      user: {},
    },
  });
};

exports.getUser = (req, res) => {
  const { user } = req.params;

  res.status(200).json({
    status: 'success',
    data: {
      user,
    },
  });
};
