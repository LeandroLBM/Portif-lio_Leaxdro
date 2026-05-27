var database = require("../database/config");

function buscarMetricasGerais() {

    var instrucaoSql = `
        SELECT 
            count(idAv) as avaliacoes,
            avg(nota_tematica) as media_tematica,
            avg(nota_informacoes) as media_informacoes,
            avg(nota_design) as media_design,
            avg(nota_geral) as media_geral,
            max(dtAvaliacao) as data_hora
        FROM avBase;
    `;

    return database.executar(instrucaoSql);
};

function cadastrar(idUsuario, tematica, informacoes, desing, geral) {

    console.log("Cadastrar avaliação:", idUsuario, tematica, informacoes, desing, geral );

    var instrucaoSql = `
        INSERT INTO avBase (nota_tematica, nota_informacoes, nota_design, nota_geral, fkUsuario) VALUES ('${tematica}', '${informacoes}', '${desing}', '${geral}', '${idUsuario}' );
    `;

    console.log("Executando a instrução SQL: \n" + instrucaoSql);
    console.log(instrucaoSql);
    return database.executar(instrucaoSql);
}

function verificarAvaliacao(idUsuario) {

    var instrucaoSql = `
        SELECT * FROM avBase
        WHERE fkUsuario = ${idUsuario};
    `;

    return database.executar(instrucaoSql);
}
module.exports = {
    buscarMetricasGerais,
    cadastrar,
    verificarAvaliacao,
};