import { useEffect, useState } from "react";
import { addStudent, deleteStudent, getStudents } from "./services/studentService";

const emptyForm = { rollNo: "", name: "", age: "", branch: "ECE" };

export default function App() {
  const [students, setStudents] = useState([]);
  const [form, setForm] = useState(emptyForm);
  const [message, setMessage] = useState("Loading students...");
  const [busy, setBusy] = useState(false);

  async function refresh() {
    try { setStudents(await getStudents()); setMessage(""); }
    catch (error) { setMessage(error.message); }
  }
  useEffect(() => { refresh(); }, []);

  async function handleSubmit(event) {
    event.preventDefault();
    setBusy(true);
    try {
      await addStudent({ ...form, age: Number(form.age) });
      setForm(emptyForm);
      setMessage("Student added successfully.");
      await refresh();
    } catch (error) { setMessage(error.message); }
    finally { setBusy(false); }
  }

  async function handleDelete(id) {
    try { await deleteStudent(id); setMessage("Student deleted."); await refresh(); }
    catch (error) { setMessage(error.message); }
  }

  return (
    <main className="container">
      <header><p className="eyebrow">FSD WORKSHOP-I · ECE</p><h1>Student Management System</h1><p className="sub">Add, view and manage student records.</p></header>
      <section className="panel">
        <h2>Add a student</h2>
        <form onSubmit={handleSubmit} className="form">
          <input placeholder="Roll number" value={form.rollNo} onChange={e => setForm({ ...form, rollNo: e.target.value })} required />
          <input placeholder="Full name" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} required />
          <input type="number" min="1" placeholder="Age" value={form.age} onChange={e => setForm({ ...form, age: e.target.value })} required />
          <input placeholder="Branch" value={form.branch} onChange={e => setForm({ ...form, branch: e.target.value })} required />
          <button disabled={busy}>{busy ? "Saving..." : "Add student"}</button>
        </form>
      </section>
      <section className="panel">
        <div className="list-head"><h2>Students</h2><button className="secondary" onClick={refresh}>Refresh</button></div>
        {message && <p className="message">{message}</p>}
        {students.length === 0 ? <p className="muted">No student records to display yet.</p> : (
          <div className="table-wrap"><table><thead><tr><th>Roll No.</th><th>Name</th><th>Age</th><th>Branch</th><th>Action</th></tr></thead>
            <tbody>{students.map(s => <tr key={s._id}><td>{s.rollNo}</td><td>{s.name}</td><td>{s.age}</td><td>{s.branch}</td><td><button className="danger" onClick={() => handleDelete(s._id)}>Delete</button></td></tr>)}</tbody>
          </table></div>
        )}
      </section>
      <footer>Built with React, Express and MongoDB · FSD Workshop-I (25VA351)</footer>
    </main>
  );
}
