import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

function Login() {
    const [username_usuario, setNome] = useState('');
    const [senha_usuario, setSenha] = useState('');
    const [tipo_usuario, setTipo] = useState('aluno');
    const [error, setError] = useState('');
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        try {
            const response = await fetch('http://localhost:3001/usuarios/login', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ username_usuario, senha_usuario, tipo_usuario })
            });
            const data = await response.json();
            if (response.ok) {
                navigate('/');
            } else {
                setError(data.error || 'Erro ao fazer login.');
            }
        } catch (err) {
            setError('Erro de conexão com o servidor.');
        }
    };

    return (
        <div>
            <h2>Login</h2>
            <form onSubmit={handleSubmit}>
                <input
                    type="text"
                    placeholder="Usuário"
                    value={username_usuario}
                    onChange={e => setNome(e.target.value)}
                />
                <input
                    type="password"
                    placeholder="Senha"
                    value={senha_usuario}
                    onChange={e => setSenha(e.target.value)}
                />
                <select value={tipo_usuario} onChange={e => setTipo(e.target.value)}>
                    <option value="aluno">Aluno</option>
                    <option value="professor">Professor</option>
                    <option value="admin">Admin</option>
                </select>
                <button type="submit">Entrar</button>
            </form>
            {error && <p style={{ color: 'red' }}>{error}</p>}
        </div>
    );
}

export default Login;