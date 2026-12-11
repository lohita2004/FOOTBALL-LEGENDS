
import { useState } from "react";
import {
  LayoutDashboard,
  Users,
  Plus,
  Search,
  Pencil,
  Trash2,
  LogOut,
  Trophy,
  X,
  Save,
  ImagePlus,
} from "lucide-react";
import "./Admin.css";


const initialPlayers = [
  { id: 1, name: "Lionel Messi", country: "Argentina", position: "Forward", goals: "850+", caps: "190" },
  { id: 2, name: "Cristiano Ronaldo", country: "Portugal", position: "Forward", goals: "950+", caps: "220" },
  { id: 3, name: "Pelé", country: "Brazil", position: "Forward", goals: "700+", caps: "92" },
  { id: 4, name: "Diego Maradona", country: "Argentina", position: "Midfielder", goals: "300+", caps: "91" },
  { id: 5, name: "Zinedine Zidane", country: "France", position: "Midfielder", goals: "125+", caps: "108" },
  { id: 6, name: "Ronaldo Nazário", country: "Brazil", position: "Forward", goals: "400+", caps: "98" },
  { id: 7, name: "Johan Cruyff", country: "Netherlands", position: "Forward", goals: "300+", caps: "48" },
  { id: 8, name: "Ronaldinho", country: "Brazil", position: "Midfielder", goals: "280+", caps: "97" },
  { id: 9, name: "Franz Beckenbauer", country: "Germany", position: "Defender", goals: "100+", caps: "103" },
  { id: 10, name: "Andrés Iniesta", country: "Spain", position: "Midfielder", goals: "100+", caps: "131" },
];

const emptyForm = {
  name: "",
  country: "",
  position: "Forward",
  goals: "",
  caps: "",
  photo: "",
};

function Admin() {
  const [players, setPlayers] = useState(initialPlayers);
  const [search, setSearch] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [editId, setEditId] = useState(null);
  const [form, setForm] = useState(emptyForm);

  const filteredPlayers = players.filter((player) =>
    player.name.toLowerCase().includes(search.toLowerCase())
  );

  function handleChange(event) {
    const { name, value } = event.target;
    setForm((previous) => ({ ...previous, [name]: value }));
  }

  function handlePhoto(event) {
    const file = event.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith("image/")) {
      alert("Please select an image file.");
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      setForm((previous) => ({
        ...previous,
        photo: reader.result,
      }));
    };
    reader.readAsDataURL(file);
  }

  function openAddForm() {
    setEditId(null);
    setForm(emptyForm);
    setShowForm(true);
  }

  function openEditForm(player) {
    setEditId(player.id);
    setForm({ ...emptyForm, ...player });
    setShowForm(true);
  }

  function savePlayer(event) {
    event.preventDefault();

    if (!form.name.trim() || !form.country.trim()) {
      alert("Please enter player name and country.");
      return;
    }

    if (editId !== null) {
      setPlayers((previous) =>
        previous.map((player) =>
          player.id === editId ? { ...player, ...form } : player
        )
      );
    } else {
      setPlayers((previous) => [
        ...previous,
        { ...form, id: Date.now() },
      ]);
    }

    setShowForm(false);
    setForm(emptyForm);
    setEditId(null);
  }

  function deletePlayer(id) {
    if (window.confirm("Are you sure you want to delete this player?")) {
      setPlayers((previous) =>
        previous.filter((player) => player.id !== id)
      );
    }
  }

  return (
    <div className="admin-layout">
      <aside className="admin-sidebar">
        <a href="/" className="admin-brand">
          <Trophy size={25} />
          <span>FOOTBALL <b>LEGENDS</b></span>
        </a>

        <p className="sidebar-label">MAIN MENU</p>

        <div className="sidebar-link active">
          <LayoutDashboard size={19} />
          Dashboard
        </div>

        <div className="sidebar-link">
          <Users size={19} />
          Players
        </div>

        <div className="sidebar-bottom">
          <div className="admin-profile">
            <div className="admin-avatar">A</div>
            <div>
              <strong>Administrator</strong>
              <span>Admin Account</span>
            </div>
          </div>
          <a href="/" className="sidebar-link">
            <LogOut size={19} />
            Back to Website
          </a>
        </div>
      </aside>

      <main className="admin-main">
        <header className="admin-header">
          <div>
            <p className="admin-subtitle">WELCOME BACK</p>
            <h1>Dashboard</h1>
          </div>
          <span className="admin-status">ADMIN PANEL</span>
        </header>

        <section className="admin-stats">
          <div className="admin-stat-card">
            <span>Total Players</span>
            <strong>{players.length}</strong>
            <Users size={25} />
          </div>
          <div className="admin-stat-card">
            <span>Forwards</span>
            <strong>{players.filter((p) => p.position === "Forward").length}</strong>
            <Trophy size={25} />
          </div>
          <div className="admin-stat-card">
            <span>Midfielders</span>
            <strong>{players.filter((p) => p.position === "Midfielder").length}</strong>
            <LayoutDashboard size={25} />
          </div>
        </section>

        <section className="admin-table-section">
          <div className="admin-table-heading">
            <div>
              <p className="admin-subtitle">DATABASE OVERVIEW</p>
              <h2>Player Management</h2>
            </div>

            <button className="add-player-btn" onClick={openAddForm}>
              <Plus size={18} /> Add Player
            </button>
          </div>

          <div className="admin-search">
            <Search size={18} />
            <input
              placeholder="Search players..."
              value={search}
              onChange={(event) => setSearch(event.target.value)}
            />
          </div>

          <div className="admin-table-wrapper">
            <table className="admin-table">
              <thead>
                <tr>
                  <th>PLAYER NAME</th>
                  <th>COUNTRY</th>
                  <th>POSITION</th>
                  <th>GOALS</th>
                  <th>CAPS</th>
                  <th>ACTIONS</th>
                </tr>
              </thead>

              <tbody>
                {filteredPlayers.map((player) => (
                  <tr key={player.id}>
                    <td>
                      <div className="admin-player-name">
                        {player.photo ? (
                          <img src={player.photo} alt="" />
                        ) : (
                          <span>{player.name.slice(0, 1)}</span>
                        )}
                        <strong>{player.name}</strong>
                      </div>
                    </td>
                    <td>{player.country}</td>
                    <td>
                      <span className="position-tag">{player.position}</span>
                    </td>
                    <td>{player.goals || "-"}</td>
                    <td>{player.caps || "-"}</td>
                    <td>
                      <div className="admin-actions">
                        <button
                          className="edit-btn"
                          onClick={() => openEditForm(player)}
                          title="Edit player"
                        >
                          <Pencil size={16} />
                        </button>
                        <button
                          className="delete-btn"
                          onClick={() => deletePlayer(player.id)}
                          title="Delete player"
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}

                {filteredPlayers.length === 0 && (
                  <tr>
                    <td colSpan="6" className="empty-row">
                      No players found.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </section>
      </main>

      {showForm && (
        <div className="admin-modal-overlay">
          <form className="admin-modal" onSubmit={savePlayer}>
            <div className="modal-heading">
              <div>
                <p className="admin-subtitle">PLAYER INFORMATION</p>
                <h2>{editId !== null ? "Edit Player" : "Add New Player"}</h2>
              </div>
              <button
                type="button"
                className="modal-close"
                onClick={() => setShowForm(false)}
              >
                <X />
              </button>
            </div>

            <label>Player Name</label>
            <input
              name="name"
              value={form.name}
              onChange={handleChange}
              placeholder="Enter player name"
              required
            />

            <label>Country</label>
            <input
              name="country"
              value={form.country}
              onChange={handleChange}
              placeholder="Enter country"
              required
            />

            <label>Position</label>
            <select
              name="position"
              value={form.position}
              onChange={handleChange}
            >
              <option>Forward</option>
              <option>Midfielder</option>
              <option>Defender</option>
              <option>Goalkeeper</option>
            </select>

            <div className="modal-two-columns">
              <div>
                <label>Goals</label>
                <input
                  name="goals"
                  value={form.goals}
                  onChange={handleChange}
                  placeholder="e.g. 100+"
                />
              </div>
              <div>
                <label>International Caps</label>
                <input
                  name="caps"
                  value={form.caps}
                  onChange={handleChange}
                  placeholder="e.g. 90"
                />
              </div>
            </div>

            <label>Player Photo</label>
            <label className="photo-upload">
              <ImagePlus size={20} />
              Choose Player Image
              <input
                type="file"
                accept="image/*"
                onChange={handlePhoto}
                hidden
              />
            </label>

            {form.photo && (
              <img className="modal-preview" src={form.photo} alt="Preview" />
            )}

            <button className="save-player-btn" type="submit">
              <Save size={18} />
              {editId !== null ? "Update Player" : "Save Player"}
            </button>
          </form>
        </div>
      )}
    </div>
  );
}

export default Admin;
