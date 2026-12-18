
import { useRef, type FormEvent } from 'react';

function UncontrolledNameForm() {
    // Membuat ref untuk input
    const nameInputRef = useRef<HTMLInputElement>(null);

    // Fungsi ketika form dikirim
    const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();

        // Memeriksa apakah input tersedia
        const input = nameInputRef.current;

        if (!input) return;

        // Mengambil nilai input
        alert('Nama yang disubmit: ' + input.value);

        // Mengosongkan input
        input.value = '';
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
                    placeholder="Masukkan nama"
                />
            </label>

            <button type="submit">
                Kirim
            </button>
        </form>
    );
}

export default UncontrolledNameForm;
