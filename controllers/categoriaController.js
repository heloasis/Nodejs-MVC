const model = require("../models/categoriaModel");

exports.index = (req, res) => {
  const categorias = model.listar();
  res.render("categorias/index", { categorias });
};

exports.nova = (req, res) => {
  res.render("categorias/nova");
};

exports.editar = (req, res) => {
  const id = req.params.id;
  res.send("Editar categoria ID: " + id);
};

exports.excluir = (req, res) => {
  const id = req.params.id;
  res.send("Excluir categoria ID: " + id);
};