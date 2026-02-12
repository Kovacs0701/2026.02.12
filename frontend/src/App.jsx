
import { useState, useEffect } from 'react';

const API = 'http://localhost:3000/fruits';

function App() {
  const [gyumolcsok, setGyumolcsok] = useState([]);
  const [uj, setUj] = useState({
    nev: '',
    megjegyzes: '',
    nev_eng: '',
    alt_szoveg: '',  
    src: ''
  });

  useEffect(() => {
    betolt();
  }, []);

  const betolt = async () => {
    try {
      const res = await fetch(API);
      const data = await res.json();
      setGyumolcsok(data);
    } catch (err) {
      console.error('lista hiba', err);
    }
  };

  const hozzaad = async (e) => {
    e.preventDefault();
    try {
      await fetch(API, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(uj),
      });
      setUj({ nev: '', megjegyzes: '', nev_eng: '', alt_szoveg: '', src: '' });
      betolt();
    } catch (err) {
      console.error('hozzáadás hiba', err);
    }
  };

  const torol = async (id) => {
    if (!window.confirm('Biztos törlöd?')) return;
    try {
      await fetch(`${API}/${id}`, { method: 'DELETE' });
      betolt();
    } catch (err) {
      console.error('törlés hiba', err);
    }
  };

  return (
    <div style={{ padding: '20px', maxWidth: '900px', margin: '0 auto' }}>
      <h1>Gyümölcsök</h1>

      {/* Új hozzáadása – most már az alt_szoveg is látható input */}
      <form onSubmit={hozzaad}>
        <input
          placeholder="Név *"
          value={uj.nev}
          onChange={(e) => setUj({ ...uj, nev: e.target.value })}
          required
        />
        <input
          placeholder="Megjegyzés"
          value={uj.megjegyzes}
          onChange={(e) => setUj({ ...uj, megjegyzes: e.target.value })}
        />
        <input
          placeholder="Angol név"
          value={uj.nev_eng}
          onChange={(e) => setUj({ ...uj, nev_eng: e.target.value })}
        />
        <input
          placeholder="Alternatív szöveg"
          value={uj.alt_szoveg}
          onChange={(e) => setUj({ ...uj, alt_szoveg: e.target.value })}
        />
        <input
          placeholder="Kép URL"
          value={uj.src}
          onChange={(e) => setUj({ ...uj, src: e.target.value })}
        />
        <button type="submit">Hozzáad</button>
      </form>

      {}
      <table style={{ width: '100%', marginTop: '30px', borderCollapse: 'collapse' }}>
        <thead>
          <tr style={{ background: '#f0f8ff' }}>
            <th>ID</th>
            <th>Név</th>
            <th>Megjegyzés</th>
            <th>Kép</th>
            <th>Művelet</th>
          </tr>
        </thead>
        <tbody>
          {gyumolcsok.map((g) => (
            <tr key={g.gyumolcsid}>
              <td>{g.gyumolcsid}</td>
              <td>{g.nev}</td>
              <td>{g.megjegyzes || '-'}</td>
              <td>
                {g.src ? (
                  <img
                    src={g.src}
                    alt={g.alt_szoveg || g.nev}   
                    style={{ maxHeight: '60px' }}
                  />
                ) : (
                  '-'
                )}
              </td>
              <td>
                <button onClick={() => torol(g.gyumolcsid)} style={{ color: 'red' }}>
                  Töröl
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default App;