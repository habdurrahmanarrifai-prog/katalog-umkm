
import { useState } from 'react';
import type { ChangeEvent, FormEvent } from 'react';

function ValidationForm() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [emailError, setEmailError] = useState('');
    const [passwordError, setPasswordError] = useState('');

    // Validasi email
    const validateEmail = (email: string): string => {
        if (!email.includes('@')) {
            return 'Email harus mengandung karakter "@"';
        }
        return '';
    };

    // Validasi password
    const validatePassword = (password: string): string => {
        if (password.length < 6) {
            return 'Password minimal 6 karakter';
        }
        return '';
    };

    // Perubahan email
    const handleEmailChange = (e: ChangeEvent<HTMLInputElement>) => {
        const newEmail = e.target.value;
        setEmail(newEmail);
        setEmailError(validateEmail(newEmail));
    };

    // Perubahan password
    const handlePasswordChange = (e: ChangeEvent<HTMLInputElement>) => {
        const newPassword = e.target.value;
        setPassword(newPassword);
        setPasswordError(validatePassword(newPassword));
    };

    // Submit formulir
    const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault();

        const emailMessage = validateEmail(email);
        const passwordMessage = validatePassword(password);

        setEmailError(emailMessage);
        setPasswordError(passwordMessage);

        if (!emailMessage && !passwordMessage && email && password) {
            alert('Formulir berhasil disubmit!');
            console.log({ email, password });

            setEmail('');
            setPassword('');
            setEmailError('');
            setPasswordError('');
        } else {
            alert('Mohon perbaiki kesalahan dalam formulir.');
        }
    };

    return (
        <form onSubmit={handleSubmit}>
            <h2>Formulir dengan Validasi</h2>

            <div>
                <label>
                    Email:
                    <input
                        type="text"
                        value={email}
                        onChange={handleEmailChange}
                    />
                </label>

                {emailError && (
                    <p style={{ color: 'red', fontSize: '0.8em' }}>
                        {emailError}
                    </p>
                )}
            </div>

            <div>
                <label>
                    Password:
                    <input
                        type="password"
                        value={password}
                        onChange={handlePasswordChange}
                    />
                </label>

                {passwordError && (
                    <p style={{ color: 'red', fontSize: '0.8em' }}>
                        {passwordError}
                    </p>
                )}
            </div>

            <button type="submit">Login</button>
        </form>
    );
}

export default ValidationForm;
