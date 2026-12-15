
import { useRef } from 'react';
import type { FormEvent } from 'react';

function UncontrolledNameForm() {
    // Membuat ref untuk mengakses input
    const nameInputRef = useRef<HTMLInputElement>(null);

    const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();

        // Mengakses nilai input melalui ref
        const name = nameInputRef.current?.value ?? '';

        alert('Nama yang disubmit (Uncontrolled): ' + name);

        // Mengosongkan input secara manual
        if (nameInputRef.current) {
            nameInputRef.current.value = '';
        }
    };

    return (
        <form onSubmit={handleSubmit}>
            <h2>Uncontrolled Component</h2>

            <label>
                Nama:
                <input
                    type="text"
                    ref={nameInputRef}
                    defaultValue="John Doe"
                />
            </label>

            <button type="submit">Submit</button>
        </form>
    );
}

export default UncontrolledNameForm;
