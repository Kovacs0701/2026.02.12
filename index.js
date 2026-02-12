import express from 'express';
import pool from './adatbazis.js';
import cors from 'cors';

const app = express();
app.use(express.json());
app.use


app.get('/fruits', async (req, res) => {
    try {
        const [rows] = await pool.query('SELECT * FROM gyumolcs');
        res.json(rows);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});


   app.get('/fruits', async (req, res) => {
    try {
        const [rows] = await pool.query('SELECT * FROM gyumolcs');
        res.json(rows);
    } catch (err) {
        console.error(err);                         
        res.status(500).json({ 
            error: 'Nem sikerült lekérdezni a gyümölcsöket',
            details: err.message 
        });
    }
});


app.post('/fruits', async (req, res) => {
    const { nev, megjegyzes, nev_eng, alt_szoveg, src } = req.body;

    try {
        const [result] = await pool.query(
            `INSERT INTO gyumolcs
            (nev, megjegyzes, nev_eng, alt_szoveg, src)
            VALUES (?, ?, ?, ?, ?)`,
            [nev, megjegyzes, nev_eng, alt_szoveg, src]
        );

        res.status(201).json({
            gyumolcsid: result.insertId,
            nev
        });
    } catch (err) {
        res.status(500).json({ error: 'Beszúrás sikertelen' });
    }
});


app.put('/fruits/:id', async (req, res) => {
    const { nev, megjegyzes, nev_eng, alt_szoveg, src } = req.body;

    try {
        await pool.query(
            `UPDATE gyumolcs 
             SET nev=?, megjegyzes=?, nev_eng=?, alt_szoveg=?, src=?
             WHERE gyumolcsid=?`,
            [nev, megjegyzes, nev_eng, alt_szoveg, src, req.params.id]
        );

        res.json({ message: 'Sikeres frissítés' });
    } catch (err) {
        res.status(500).json({ error: 'Módosítás sikertelen' });
    }
});


app.delete('/fruits/:id', async (req, res) => {
    try {
        await pool.query(
            'DELETE FROM gyumolcs WHERE gyumolcsid = ?',
            [req.params.id]
        );
        res.json({ message: 'Sikeres törlés' });
    } catch (err) {
        res.status(500).json({ error: 'Törlés sikertelen' });
    }
});


app.listen(3000, () => {
    console.log('Backend fut: http://localhost:3000');
});
