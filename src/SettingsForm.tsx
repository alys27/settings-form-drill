import { useState } from 'react';

export default function SettingsForm() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [notifications, setNotifications] = useState(true);
  const [saved, setSaved] = useState(false);

  function handleSubmit(e: any) {
    e.preventDefault();
    console.log({ name, email, notifications });
    setSaved(true);
  }

  return (
    <form onSubmit={handleSubmit}>
      <h2>Settings</h2>

      <div>
        <label>Name</label>
        <input value={name} onChange={(e) => setName(e.target.value)} />
      </div>

      <div>
        <label>Email</label>
        <input value={email} onChange={(e) => setEmail(e.target.value)} />
      </div>

      <div>
        <label>
          <input
            type="checkbox"
            checked={notifications}
            onChange={(e) => setNotifications(e.target.checked)}
          />
          Enable notifications
        </label>
      </div>

      <button type="submit">Save</button>

      {saved && <p>Saved!</p>}
    </form>
  );
}