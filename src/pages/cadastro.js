import React, { useState } from 'react';

function Cadastro() {
  const [username_usuario, setNome] = useState('');
  const [senha_usuario, setSenha] = useState('');
  const [tipo_usuario, setTipo] = useState('aluno');

  const handleSubmit = async (e) => {
    e.preventDefault();
    const response = await fetch('http://localhost:3001/usuarios/cadastrar', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ username_usuario, senha_usuario, tipo_usuario })
    });
    const data = await response.json();
    alert(data.message || data.error);
  };

  return (
    <form onSubmit={handleSubmit}>
      <input value={username_usuario} onChange={e => setNome(e.target.value)} placeholder="Nome" />
      <br />
      <input type="password" value={senha_usuario} onChange={e => setSenha(e.target.value)} placeholder="Senha" />
      <br />
      <select value={tipo_usuario} onChange={e => setTipo(e.target.value)}>
        <option value="aluno">Aluno</option>
        <option value="professor">Professor</option>
        <option value="secretaria">Secretaria</option>
      </select>
      <button type="submit">Cadastrar</button>
    </form>
  );
}

export default Cadastro;