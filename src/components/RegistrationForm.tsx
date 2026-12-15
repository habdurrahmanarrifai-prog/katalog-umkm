
import { useState } from 'react';
import type { FormEvent, ChangeEvent } from 'react';

function RegistrationForm() {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');

    const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();

        console.log('Username:', username);
        console.log('Password:', password);

        alert(`Pendaftaran berhasil untuk username: ${username}`);

        // Mengosongkan input setelah submit
        setUsername('');
        setPassword('');
    };

    return (
        <form onSubmit={handleSubmit}>
            <h2>Formulir Pendaftaran</h2>

            <div>
                <label>
                    Username:
                    <input
                        type="text"
                        value={username}
                        onChange={(e: ChangeEvent<HTMLInputElement>) =>
                            setUsername(e.target.value)
                        }
                    />
                </label>
            </div>

            <div>
                <label>
                    Password:
                    <input
                        type="password"
                        value={password}
                        onChange={(e: ChangeEvent<HTMLInputElement>) =>
                            setPassword(e.target.value)
                        }
                    />
                </label>
            </div>

            <button type="submit">Daftar</button>
        </form>
    );
}

export default RegistrationForm;
