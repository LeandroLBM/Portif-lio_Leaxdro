var database = require("../database/config")

function cadastrar(nome, sobrenome, email, senha, nickname) {

    var cadastro = `
        INSERT INTO cadastro (nome, sobrenome, email, senha) VALUES ('${nome}','${sobrenome}','${email}','${senha}');
    `;
    console.log("Executando a instrução SQL: \n" + cadastro);

    return database.executar(cadastro)
        .then(function (resultadoCadastro) {

            var idCadastro = resultadoCadastro.insertId;

            var usuario = `
                INSERT INTO usuario (nickname, fkCadastro) VALUES ('${nickname}', ${idCadastro});
            `;
            console.log("Executando SQL: \n" + usuario);

            return database.executar(usuario);
        });
}

function autenticar(email, senha) {

    var instrucaoSql = `
        SELECT
            u.idUsuario,
            c.idCadastro,
            c.nome,
            c.sobrenome,
            c.email,
            u.nickname
        FROM cadastro c
        JOIN usuario u ON u.fkCadastro = c.idCadastro
        WHERE c.email = '${email}' 
        AND c.senha = '${senha}';
    `;

    return database.executar(instrucaoSql);
}
module.exports = {
    cadastrar,
    autenticar
};
