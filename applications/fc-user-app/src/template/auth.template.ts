export const LoginFieldsPayload = {
    email: '',
    password: '',
}

export const RegisterFieldsPayload = {
    full_name: '',
    username: '',
    email: '',
    password: '',
    confirmPass: '',
    referral_by: '',
}

export const loginFields = [
    {
        label: 'Correo electrónico',
        type: 'email',
        name: 'email',
        placeholder: 'juan@example.com',
    },
    {
        label: 'Contraseña',
        type: 'password',
        name: 'password',
        placeholder: '••••••••••••••••',
    },
];

export const registerFields = [
    {
        label: 'Nombre completo',
        type: 'text',
        name: 'fullname',
        placeholder: 'Juan Rodríguez',
    },
    {
        label: 'Nombre de usuario',
        type: 'text',
        name: 'username',
        placeholder: 'juanb12',
    },
    ...loginFields, // email + password también van en el registro
    {
        label: 'Confirmar contraseña',
        type: 'password',
        name: 'confirmPass',
        placeholder: '••••••••••••••••',
    },
];