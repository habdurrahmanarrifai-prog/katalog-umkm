import { useState, type ChangeEvent, } from 'react';

function NameForm() {
    const [name, setName] = useState('');

    const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
        setName(event.target.value); // Memperbarui state setiap kali input berubah
    };

    const handleSubmit = (event: { preventDefault: () => void; }) => {
        event.preventDefault(); // Mencegah refresh halaman
        alert('Nama yang disubmit: ' + name);
        setName(''); // Mengosongkan input setelah submit
    };

    return (
        <form onSubmit={handleSubmit}>
            <h2>Controlled Component</h2>
            <label>
                Nama:
                <input type="text" value={name} onChange={handleChange} />
            </label>
            <p>Anda mengetik: {name}</p>
            <button type="submit">Submit</button>
        </form>
    );
}

export default NameForm;