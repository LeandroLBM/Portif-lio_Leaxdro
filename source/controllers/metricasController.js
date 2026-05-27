var metricasModel = require("../models/metricasModel");

function buscarMetricasGerais(req, res) {

    metricasModel.buscarMetricasGerais()
        .then(resultado => {
            res.status(200).json(resultado);
        })
        .catch(erro => {
            console.log(erro);
            res.status(500).json(erro.sqlMessage);
        });
};

function cadastrar(req, res) {

    var idUsuario = req.body.idUsuarioServer;

    var tematica = req.body.tematicaServer;
    var informacoes = req.body.informacoesServer;
    var desing = req.body.desingServer;
    var geral = req.body.geralServer;

    if (idUsuario == undefined) {
        res.status(400).send("O idUsuario está undefined!");

    } else if (tematica == undefined) {
        res.status(400).send("A nota de tematica está undefined!");

    } else if (informacoes == undefined) {
        res.status(400).send("A nota de informações está undefined!");

    } else if (desing == undefined) {
        res.status(400).send("A nota de desing está undefined!");

    } else if (geral == undefined) {
        res.status(400).send("A nota geral está undefined!");

    } else {

        metricasModel.cadastrar(
            idUsuario,
            tematica,
            informacoes,
            desing,
            geral
        )
        .then(function (resultado) {

            res.json(resultado);

        }).catch(function (erro) {

            console.log(erro);

            console.log(
                "\nHouve um erro ao realizar o cadastro de notas! Erro: ",
                erro.sqlMessage
            );

            res.status(500).json(erro.sqlMessage);
        });
    }
}
function verificarAvaliacao(req, res) {

    var idUsuario = req.params.idUsuario;

    metricasModel.verificarAvaliacao(idUsuario)
        .then(resultado => {

            if (resultado.length > 0) {
                res.status(200).json({
                    avaliou: true
                });
            } else {
                res.status(200).json({
                    avaliou: false
                });
            }

        })
        .catch(erro => {
            console.log(erro);
            res.status(500).json(erro.sqlMessage);
        });
}
module.exports = {
    buscarMetricasGerais,
    cadastrar,
    verificarAvaliacao,
};
