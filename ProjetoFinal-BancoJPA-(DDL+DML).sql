CREATE TABLE tb_aluno (
    id BIGSERIAL PRIMARY KEY,
    nome VARCHAR(255) NOT NULL,
    sexo VARCHAR(1) NOT NULL,
    dt_nasc DATE NOT NULL
);

INSERT INTO tb_aluno (nome, sexo, dt_nasc) VALUES ('João Silva', 'M', '2000-01-15');
INSERT INTO tb_aluno (nome, sexo, dt_nasc) VALUES ('Maria Souza', 'F', '1999-05-20');
INSERT INTO tb_aluno (nome, sexo, dt_nasc) VALUES ('Pedro Santos', 'M', '2001-11-10');
INSERT INTO tb_aluno (nome, sexo, dt_nasc) VALUES ('Ana Oliveira', 'F', '2002-03-25');


