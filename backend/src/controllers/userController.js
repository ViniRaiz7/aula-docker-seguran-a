async function me(req, res) {
  return res.json({
    usuario: req.user,
  });
}

module.exports = {
  me,
};
