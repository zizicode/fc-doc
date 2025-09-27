import React, { useState } from 'react';
import './authen.scss';
import { LoginServices, type loginProps } from '../../security/services/auth.services';

const Authenticate: React.FC = () => {
  const [payload, setPayload] = useState<loginProps>({ nick: '', password: '' });
  const [err, setErr] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setErr(null);

    const res = await LoginServices(payload);
    if (res?.success === false) {
      setErr(res.message);
    }
  };

  return (
    <div className="admin-login">
      <div className="login-container">
        {/* HEADER */}
        <div className="login-header">
          <div className="logo">
            {/* Aquí puedes meter tu logo en svg o img */}
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 2L2 7h20L12 2zm0 20l10-5V9L12 14 2 9v8l10 5z" />
            </svg>
          </div>
          <h1>Bienvenido</h1>
          <p>Inicia sesión en tu cuenta</p>
        </div>

        {/* FORM */}
        <form className="login-form" onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="nick">Usuario o Email</label>
            <div className="input-wrapper">
              <span className="input-icon">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <path d="M16 21v-2a4 4 0 0 0-8 0v2M12 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8z" />
                </svg>
              </span>
              <input
                type="text"
                id="nick"
                name="nick"
                placeholder="username or email"
                autoComplete='off'
                value={payload.nick}
                onClick={() => setErr(null)}
                onChange={(e) =>
                  setPayload((prev) => ({
                    ...prev,
                    nick: e.target.value,
                  }))
                }
                className={err ? 'error' : ''}
              />
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="password">Contraseña</label>
            <div className="input-wrapper">
              <span className="input-icon">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
                  <path d="M7 11V7a5 5 0 0 1 10 0v4" />
                </svg>
              </span>
              <input
                type="password"
                id="password"
                name="password"
                placeholder="********"
                autoComplete="current-password" 
                value={payload.password}
                onClick={() => setErr(null)}
                onChange={(e) =>
                  setPayload((prev) => ({
                    ...prev,
                    password: e.target.value,
                  }))
                }
                className={err ? 'error' : ''}
              />
            </div>
            {err && (
              <div className="error-message">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <circle cx="12" cy="12" r="10" />
                  <line x1="12" y1="8" x2="12" y2="12" />
                  <line x1="12" y1="16" x2="12.01" y2="16" />
                </svg>
                {err}
              </div>
            )}
          </div>

          <div className="form-options">
            <div className="remember-me">
              <input type="checkbox" id="remember" />
              <label htmlFor="remember">Recuérdame</label>
            </div>
            <a href="#" className="forgot-password">
              ¿Olvidaste tu contraseña?
            </a>
          </div>

          <button type="submit" className="login-button">
            Iniciar sesión
          </button>
        </form>

        {/* FOOTER */}
        <div className="login-footer">
          <p>
            ¿No tienes cuenta? <a href="#">Regístrate</a>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Authenticate;
