const users = new Map(); // key: email

function createUser(user) {
  users.set(user.email, user);
}

function findUserByEmail(email) {
  return users.get(email);
}

module.exports = { createUser, findUserByEmail };