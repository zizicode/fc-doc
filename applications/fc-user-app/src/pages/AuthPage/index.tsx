import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import './auth.scss';

import Input from '../../components/form/Input';
import { loginFields, registerFields, LoginFieldsPayload, RegisterFieldsPayload } from '../../template/auth.template';
import type { LoginPayload, RegisterPayload, RequestApi } from '../../types';

import { useUserStore } from '../../store';
import { validateForm } from '../../lib/formeazy';
import { required, isEmail, minLength, equalsTo, isValidUsername } from '../../lib/formeazy/rules';
import { LoginServices, RegisterServices } from '../../services/auth.service';
import { useReferralCode } from '../../hooks/useReferralCode';

const loginSchema = {
  email: [required(), isEmail()],
  password: [required()],
};

const registerSchema = {
  fullname: [required()],
  username: [required(), isValidUsername()],
  email: [required(), isEmail()],
  password: [required(), minLength(6)],
  confirmPass: [required(), equalsTo('password')],
};

const Login: React.FC = () => {
  const [mode, setMode] = useState<'login' | 'register'>('login');
  const [payload, setPayload] = useState(LoginFieldsPayload);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [focusedField, setFocusedField] = useState<string>('');

  const referralCode = useReferralCode();

  useEffect(() => {
    if (referralCode) {
      setMode('register');
      setPayload((prev) => ({ ...prev, referral_by: referralCode }));
    } else {
      setMode('login');
    }
  }, [referralCode]);

  const isLogin = mode === 'login';
  const fields = isLogin ? loginFields : registerFields;

  const switchMode = (nextMode: 'login' | 'register') => {
    setMode(nextMode);
    setErrors({});
    setFocusedField('');
    setPayload(nextMode === 'login' ? LoginFieldsPayload : RegisterFieldsPayload);
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setFocusedField('');

    const schema = isLogin ? loginSchema : registerSchema;
    const validationErrors = validateForm(schema, payload);
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) return;

    try {
      const response = isLogin
        ? await LoginServices(payload as LoginPayload) as RequestApi
        : await RegisterServices(payload as RegisterPayload) as RequestApi;
    
        if (response?.data) {
          useUserStore.getState().setData(response.data);
        }
    } catch (error) {
      console.error('❌ Error en la solicitud:', error);
    }
  };

  return (
    <div className='auth-pages'>
      <div className='content' data-aos='zoom-in'>
        <div className='option-auth'>
          <button className={isLogin ? 'active' : ''} onClick={() => switchMode('login')}>
            Iniciar Sesión
          </button>
          <button className={!isLogin ? 'active' : ''} onClick={() => switchMode('register')}>
            Registrarse
          </button>
        </div>

        <h2>{isLogin ? 'Accede a tu cuenta' : 'Crea una cuenta'}</h2>
        {referralCode && <p>Referido por: {referralCode}</p>}

        <form className='form-auth' onSubmit={handleSubmit}>
          {fields.map((field) => (
            <Input
              key={field.name}
              label={field.label}
              type={field.type}
              name={field.name}
              value={payload}
              placeholder={field.placeholder}
              clss={focusedField === field.name ? 'focus' : ''}
              errorInput={!!errors[field.name]}
              onClick={() => {
                setErrors((prev) => {
                  const newErrors = { ...prev };
                  delete newErrors[field.name];
                  return newErrors;
                });
                setFocusedField(field.name);
              }}
              onChange={(e) =>
                setPayload((prev) => ({
                  ...prev,
                  [field.name]: e.target.value,
                }))
              }
            />
          ))}

          <div className='buttons'>
            {isLogin && <Link to='#'>Olvidé mi contraseña</Link>}
            <button type='submit'>
              {isLogin ? 'Iniciar Sesión' : 'Registrarme'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Login;
