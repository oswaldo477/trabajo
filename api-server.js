const express = require('express'); 
const cors = require('cors');
const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());



let contacts = [];
let nextId = 1;

const normalize = s =>
  s
    .normalize('NFD')                  
    .replace(/[\u0300-\u036f]/g, '')    
    .toLowerCase();                     

app.get('/contacts', (req, res) => {
  const { name } = req.query;
  if (name) {
    const nameNorm = normalize(name);
    return res.json(
      contacts.filter(c =>
        normalize(c.name).includes(nameNorm) ||
        normalize(c.email).includes(nameNorm) ||
        normalize(c.phone).includes(nameNorm)
      )
    );
  }
  res.json(contacts);
});

app.post('/contacts', (req, res) => {
  const { name, email, phone, age } = req.body;
  const contact = { id: nextId++, name, email, phone, age };
  contacts.push(contact);
  res.status(201).json(contact);
});

app.patch('/contacts/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const idx = contacts.findIndex(c => c.id === id);
  if (idx === -1) return res.status(404).json({ error: 'No encontrado' });
  const { name, email, phone, age } = req.body;
  contacts[idx] = {
    ...contacts[idx],
    ...(name !== undefined && { name }),
    ...(email !== undefined && { email }),
    ...(phone !== undefined && { phone }),
    ...(age !== undefined && { age })
  };
  res.json(contacts[idx]);
});

app.delete('/contacts/:id', (req, res) => {
  const id = parseInt(req.params.id);
  contacts = contacts.filter(c => c.id !== id);
  res.status(204).send();
});

app.listen(PORT, () => {
  console.log(`API escuchando en http://localhost:${PORT}`);
});
