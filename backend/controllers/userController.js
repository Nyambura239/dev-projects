const users = [
  { id: 1, name: "Grace" },
  { id: 2, name: "John" }
];

const getUsers = (req, res) => {
  res.json(users);
};

const createUser = (req, res) => {
  const newUser = req.body;

  users.push(newUser);

  res.json({
    message: "User added",
    users
  });
};

module.exports = { getUsers, createUser };