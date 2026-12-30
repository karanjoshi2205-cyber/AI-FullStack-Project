
import { useState } from 'react'

const navigation = [
  { name: 'Dashboard', icon: '⌂' },
  { name: 'My Tasks', icon: '☑' },
  { name: 'Documents', icon: '▤' },
  { name: 'Reminders', icon: '◷' },
  { name: 'Settings', icon: '⚙' },
]

const initialTasks = [
  { title: 'Submit internship application', category: 'Career', date: '31 Dec 2026', priority: 'High', status: 'Pending' },
  { title: 'TBI project submission', category: 'Project', date: '3 Jan 2027', priority: 'High', status: 'Pending' },
  { title: 'Complete project documentation', category: 'Project', date: '2 Jan 2027', priority: 'High', status: 'Pending' },
  { title: 'Register for hackathon', category: 'Career', date: '5 Jan 2027', priority: 'Medium', status: 'Pending' },
  { title: 'Submit college assignment', category: 'College', date: '4 Jan 2027', priority: 'Medium', status: 'Pending' },
  { title: 'Pay electricity bill', category: 'Personal', date: '2 Jan 2027', priority: 'High', status: 'Pending' },
  { title: 'Buy groceries', category: 'Personal', date: '30 Dec 2026', priority: 'Low', status: 'Pending' },
  { title: 'Book train tickets', category: 'Travel', date: '6 Jan 2027', priority: 'Medium', status: 'Pending' },
  { title: 'Renew important documents', category: 'Personal', date: '10 Jan 2027', priority: 'Low', status: 'Completed' },
  { title: 'Prepare project presentation', category: 'Project', date: '7 Jan 2027', priority: 'Medium', status: 'Completed' },
  { title: 'Upload internship documents', category: 'Career', date: '26 Dec 2026', priority: 'High', status: 'Completed' },
  { title: 'Register for college event', category: 'College', date: '24 Dec 2026', priority: 'Low', status: 'Completed' },
  { title: 'Organise travel documents', category: 'Travel', date: '22 Dec 2026', priority: 'Low', status: 'Completed' },
]

const categories = ['All Categories', 'College', 'Career', 'Project', 'Personal', 'Travel']

function App() {
  const [activePage, setActivePage] = useState('Dashboard')
  const [tasks, setTasks] = useState(initialTasks)
  const [statusFilter, setStatusFilter] = useState('All')
  const [categoryFilter, setCategoryFilter] = useState('All Categories')
  const [searchTerm, setSearchTerm] = useState('')
  const pending = tasks.filter(task => task.status === 'Pending')
  const completed = tasks.filter(task => task.status === 'Completed')

  function toggleTask(index) {
    setTasks(current =>
      current.map((task, i) =>
        i === index
          ? { ...task, status: task.status === 'Pending' ? 'Completed' : 'Pending' }
          : task
      )
    )
  }

  const visibleTasks = tasks
  .map((task, index) => ({ ...task, originalIndex: index }))
  .filter(task =>
    task.title.toLowerCase().includes(searchTerm.toLowerCase())
  )
  .filter(task => statusFilter === 'All' || task.status === statusFilter)
  .filter(task => categoryFilter === 'All Categories' || task.category === categoryFilter)
  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 md:flex">

      <aside className="w-full border-r border-slate-200 bg-white md:min-h-screen md:w-64">
        <div className="border-b border-slate-100 px-6 py-6">
          <h1 className="text-2xl font-bold tracking-tight text-slate-900">
            LifeOps <span className="text-blue-600">AI</span>
          </h1>
          <p className="mt-1 text-xs text-slate-500">
            Your Personal Life Administrator
          </p>
        </div>

        <nav className="grid grid-cols-2 gap-2 p-4 md:flex md:flex-col">
          {navigation.map(item => (
            <button
              key={item.name}
              onClick={() => setActivePage(item.name)}
              className={`flex shrink-0 items-center gap-3 rounded-lg px-4 py-3 text-sm font-medium transition ${
                activePage === item.name
                  ? 'bg-blue-50 text-blue-700'
                  : 'text-slate-600 hover:bg-slate-50'
              }`}
            >
              <span className="text-lg">{item.icon}</span>
              {item.name}
            </button>
          ))}
        </nav>

        <div className="mx-4 mt-4 hidden rounded-xl bg-slate-50 p-4 md:block">
          <p className="text-sm font-semibold">LifeOps AI</p>
          <p className="mt-1 text-xs text-slate-500">
            Organise your day, simplify your life.
          </p>
        </div>
      </aside>

      <main className="min-w-0 flex-1">

        <header className="flex items-center justify-between border-b border-slate-200 bg-white px-5 py-4 md:px-8">
          <div>
            <p className="text-sm text-slate-500">Workspace</p>
            <h2 className="font-semibold text-slate-900">{activePage}</h2>
          </div>
          <div className="flex items-center gap-3">
            <span className="hidden text-sm text-slate-600 sm:block">Karan Joshi</span>
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-100 font-semibold text-blue-700">
              KJ
            </div>
          </div>
        </header>

        <div className="mx-auto max-w-6xl space-y-7 p-5 md:p-8">

          {activePage === 'Dashboard' && (
            <>
              <section>
                <p className="text-sm font-medium text-blue-600">Wednesday, 30 December 2026</p>
                <h2 className="mt-2 text-3xl font-bold tracking-tight text-slate-900">
                  Good morning, Karan!
                </h2>
                <p className="mt-2 text-slate-500">
                  Your college, career and personal life at one place.
                </p>
              </section>

              <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {[
                  { label: 'Total Tasks', value: tasks.length, note: 'Across all categories' },
                  { label: 'Pending Tasks', value: pending.length, note: 'Need your attention' },
                  { label: 'Completed Tasks', value: completed.length, note: 'Successfully completed' },
                ].map(card => (
                  <div key={card.label} className="rounded-xl border border-slate-200 bg-white p-5">
                    <p className="text-sm font-medium text-slate-500">{card.label}</p>
                    <p className="mt-3 text-3xl font-bold text-slate-900">{card.value}</p>
                    <p className="mt-2 text-xs text-slate-500">{card.note}</p>
                  </div>
                ))}
              </section>

              <section className="grid gap-6 lg:grid-cols-3">
                <div className="rounded-xl border border-slate-200 bg-white p-5 lg:col-span-2">
                  <div className="mb-5 flex items-center justify-between">
                    <h3 className="text-lg font-semibold text-slate-900">Upcoming Tasks</h3>
                    <button onClick={() => setActivePage('My Tasks')} className="text-sm font-medium text-blue-600 hover:underline">
                      View all
                    </button>
                  </div>

                  <div className="space-y-4">
                    {pending.slice(0, 4).map(task => (
                      <div key={task.title} className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4 last:border-0">
                        <div>
                          <p className="text-sm font-semibold">{task.title}</p>
                          <p className="mt-1 text-xs text-slate-500">{task.category} · {task.date}</p>
                        </div>
                        <span className="rounded-full bg-amber-50 px-3 py-1 text-xs font-medium text-amber-700">
                          {task.priority}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="rounded-xl border border-slate-200 bg-white p-5">
                  <h3 className="text-lg font-semibold text-slate-900">✦ AI Insights</h3>
                  <p className="mt-4 text-sm leading-6 text-slate-600">
                    You have important project and internship deadlines coming up.
                    Keep track of your personal responsibilities too.
                  </p>
                  <div className="mt-5 rounded-lg bg-blue-50 p-3 text-sm text-blue-800">
                    Focus on what matters most!
                  </div>
                </div>
              </section>
            </>
          )}

          {activePage === 'My Tasks' && (
            <>
              <section>
                <h2 className="text-3xl font-bold tracking-tight text-slate-900">My Tasks</h2>
                <p className="mt-2 text-slate-500">
                  Manage your college, career and everyday responsibilities.
                </p>
              </section>

              <section className="grid gap-4 sm:grid-cols-3">
                {[
                  { label: 'All Tasks', value: tasks.length },
                  { label: 'Pending', value: pending.length },
                  { label: 'Completed', value: completed.length },
                ].map(card => (
                  <div key={card.label} className="rounded-xl border border-slate-200 bg-white p-5">
                    <p className="text-sm text-slate-500">{card.label}</p>
                    <p className="mt-3 text-3xl font-bold text-slate-900">{card.value}</p>
                  </div>
                ))}
              </section>

              <section className="rounded-xl border border-slate-200 bg-white p-5">
                <div className="flex flex-wrap gap-2 border-b border-slate-100 pb-5">
                  {['All', 'Pending', 'Completed'].map(item => (
                    <button
                      key={item}
                      onClick={() => setStatusFilter(item)}
                      className={`rounded-lg px-4 py-2 text-sm font-medium ${
                        statusFilter === item
                          ? 'bg-blue-600 text-white'
                          : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                      }`}
                    >
                      {item}
                    </button>
                  ))}
                </div>
                  <div className="mt-5">
  <label className="mb-2 block text-sm font-medium text-slate-700">
    Search Tasks
  </label>

  <input
    type="text"
    value={searchTerm}
    onChange={event => setSearchTerm(event.target.value)}
    placeholder="Search by task name..."
    className="w-full rounded-lg border border-slate-200 bg-white px-3 py-3 text-sm outline-none focus:border-blue-500 sm:w-64"
  />
</div>
                <div className="mt-5">
                  <label className="mb-2 block text-sm font-medium text-slate-700">
                    Filter by category
                  </label>
                  <select
                    value={categoryFilter}
                    onChange={event => setCategoryFilter(event.target.value)}
                    className="w-full rounded-lg border border-slate-200 bg-white px-3 py-3 text-sm sm:w-64"
                  >
                    {categories.map(category => (
                      <option key={category} value={category}>{category}</option>
                    ))}
                  </select>
                </div>

                <div className="mt-5 space-y-3">
                  {visibleTasks.map(task => (
                    <div key={task.title} className="flex flex-wrap items-center justify-between gap-3 rounded-lg border border-slate-100 p-4">
                      <div className="flex items-center gap-3">
                        <input
                          type="checkbox"
                          checked={task.status === 'Completed'}
                          onChange={() => toggleTask(task.originalIndex)}
                          className="h-4 w-4 accent-blue-600"
                        />
                        <div>
                          <p className={`text-sm font-semibold ${task.status === 'Completed' ? 'text-slate-400 line-through' : 'text-slate-800'}`}>
                            {task.title}
                          </p>
                          <p className="mt-1 text-xs text-slate-500">
                            {task.category} · Due: {task.date}
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className={`rounded-full px-3 py-1 text-xs font-medium ${
                          task.priority === 'High'
                            ? 'bg-red-50 text-red-700'
                            : task.priority === 'Medium'
                              ? 'bg-amber-50 text-amber-700'
                              : 'bg-slate-100 text-slate-600'
                        }`}>
                          {task.priority}
                        </span>
                        <span className={`rounded-full px-3 py-1 text-xs font-medium ${
                          task.status === 'Pending'
                            ? 'bg-amber-50 text-amber-700'
                            : 'bg-green-50 text-green-700'
                        }`}>
                          {task.status}
                        </span>
                      </div>
                    </div>
                  ))}

                  {visibleTasks.length === 0 && (
                    <p className="py-8 text-center text-sm text-slate-500">
                       No tasks found. Try another search or filter.
                    </p>
                  )}
                </div>
              </section>
            </>
          )}

{activePage === 'Documents' && (
  <>
    <section>
      <h2 className="text-3xl font-bold tracking-tight text-slate-900">
        My Documents
      </h2>
      <p className="mt-2 text-slate-500">
        Keep all your important documents organised in one place.
      </p>
    </section>

    <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {[
        { name: 'Personal', count: '04', icon: '▤' },
        { name: 'College', count: '06', icon: '🎓' },
        { name: 'Career', count: '03', icon: '💼' },
        { name: 'Bills & Receipts', count: '05', icon: '🧾' },
      ].map(item => (
        <div key={item.name} className="rounded-xl border border-slate-200 bg-white p-5">
          <div className="text-2xl">{item.icon}</div>
          <p className="mt-4 text-sm font-semibold text-slate-800">{item.name}</p>
          <p className="mt-1 text-xs text-slate-500">{item.count} documents</p>
        </div>
      ))}
    </section>

    <section className="rounded-xl border-2 border-dashed border-slate-300 bg-white p-8 text-center">
      <div className="text-3xl">☁</div>
      <h3 className="mt-3 text-lg font-semibold text-slate-900">
        Upload your documents
      </h3>
      <p className="mt-2 text-sm text-slate-500">
        Add PDFs, images and other important files to your workspace.
      </p>
      <label className="mt-5 inline-block cursor-pointer rounded-lg bg-blue-600 px-5 py-3 text-sm font-medium text-white hover:bg-blue-700">
        Choose Files
        <input
          type="file"
          multiple
          accept=".pdf,.png,.jpg,.jpeg,.doc,.docx"
          className="hidden"
          onChange={event => {
            const files = Array.from(event.target.files || [])
            if (files.length) {
              alert(`${files.length} file(s) selected. Upload storage will be connected later.`)
            }
          }}
        />
      </label>
      <p className="mt-3 text-xs text-slate-400">
        PDF, JPG, PNG and DOC files supported
      </p>
    </section>

    <section className="rounded-xl border border-slate-200 bg-white p-5">
      <h3 className="text-lg font-semibold text-slate-900">
        Recent Documents
      </h3>

      <div className="mt-5 space-y-4">
        {[
          { name: 'Resume.pdf', category: 'Career', date: '28 Dec 2026', icon: '📄' },
          { name: 'Semester Marksheet.pdf', category: 'College', date: '26 Dec 2026', icon: '📑' },
          { name: 'Internship Letter.pdf', category: 'Career', date: '24 Dec 2026', icon: '📄' },
          { name: 'Electricity Bill.pdf', category: 'Personal', date: '22 Dec 2026', icon: '🧾' },
          { name: 'Project Requirements.pdf', category: 'College', date: '20 Dec 2026', icon: '📋' },
        ].map(doc => (
          <div key={doc.name} className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4 last:border-0">
            <div className="flex items-center gap-3">
              <span className="text-2xl">{doc.icon}</span>
              <div>
                <p className="text-sm font-semibold text-slate-800">{doc.name}</p>
                <p className="mt-1 text-xs text-slate-500">
                  {doc.category} · {doc.date}
                </p>
              </div>
            </div>
            <span className="rounded-full bg-slate-100 px-3 py-1 text-xs text-slate-600">
              Document
            </span>
          </div>
        ))}
      </div>
    </section>

    <section className="rounded-xl border border-slate-200 bg-white p-5">
      <div className="flex items-center gap-2">
        <span className="text-xl">✦</span>
        <h3 className="text-lg font-semibold text-slate-900">
          AI Document Assistant
        </h3>
      </div>
      <p className="mt-3 text-sm leading-6 text-slate-600">
        AI will help summarise documents, identify important information,
        and highlight dates and deadlines.
      </p>
      <div className="mt-4 rounded-lg bg-blue-50 p-3 text-sm text-blue-800">
        AI document analysis will be connected in the backend.
      </div>
    </section>
  </>
)}

{activePage === 'Reminders' && (
  <>
    <section>
      <h2 className="text-3xl font-bold tracking-tight text-slate-900">
        My Reminders
      </h2>
      <p className="mt-2 text-slate-500">
        Never miss an important date, deadline or appointment.
      </p>
    </section>

    <section className="grid gap-4 sm:grid-cols-3">
      {[
        { label: 'Total Reminders', value: '08' },
        { label: 'Upcoming', value: '05' },
        { label: 'Completed', value: '03' },
      ].map(item => (
        <div key={item.label} className="rounded-xl border border-slate-200 bg-white p-5">
          <p className="text-sm text-slate-500">{item.label}</p>
          <p className="mt-3 text-3xl font-bold text-slate-900">{item.value}</p>
        </div>
      ))}
    </section>

    <section className="rounded-xl border border-slate-200 bg-white p-5">
      <h3 className="text-lg font-semibold text-slate-900">
        Upcoming Reminders
      </h3>

      <div className="mt-5 space-y-4">
        {[
          { title: 'Internship application deadline', category: 'Career', date: '31 Dec 2026', priority: 'High' },
          { title: 'Electricity bill payment', category: 'Personal', date: '2 Jan 2027', priority: 'High' },
          { title: 'TBI project submission', category: 'College', date: '3 Jan 2027', priority: 'High' },
          { title: 'Register for hackathon', category: 'Career', date: '5 Jan 2027', priority: 'Medium' },
          { title: 'Book train tickets', category: 'Travel', date: '6 Jan 2027', priority: 'Medium' },
        ].map(item => (
          <div key={item.title} className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4 last:border-0">
            <div>
              <p className="text-sm font-semibold text-slate-800">{item.title}</p>
              <p className="mt-1 text-xs text-slate-500">
                {item.category} · {item.date}
              </p>
            </div>
            <span className={`rounded-full px-3 py-1 text-xs font-medium ${
              item.priority === 'High'
                ? 'bg-red-50 text-red-700'
                : 'bg-amber-50 text-amber-700'
            }`}>
              {item.priority} Priority
            </span>
          </div>
        ))}
      </div>
    </section>

    <section className="rounded-xl border border-slate-200 bg-white p-5">
      <h3 className="text-lg font-semibold text-slate-900">
        Calendar Overview – January 2027
      </h3>

      <div className="mt-5 grid grid-cols-7 gap-2 text-center text-xs">
        {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(day => (
          <div key={day} className="py-2 font-semibold text-slate-500">{day}</div>
        ))}

        {Array.from({ length: 35 }, (_, index) => {
          const day = index - 4
          const valid = day >= 1 && day <= 31
          const highlighted = [2, 3, 5, 6, 10].includes(day)

          return (
            <div
              key={index}
              className={`rounded-lg py-3 ${
                !valid
                  ? 'text-slate-300'
                  : highlighted
                    ? 'bg-blue-50 font-bold text-blue-700'
                    : 'bg-slate-50 text-slate-700'
              }`}
            >
              {valid ? day : ''}
              {valid && highlighted && (
                <div className="mx-auto mt-1 h-1 w-1 rounded-full bg-blue-600" />
              )}
            </div>
          )
        })}
      </div>
      <p className="mt-4 text-xs text-slate-500">
        Blue dates indicate scheduled reminders.
      </p>
    </section>

    <section className="rounded-xl border border-slate-200 bg-white p-5">
      <h3 className="text-lg font-semibold text-slate-900">
        ✦ AI Reminder Assistant
      </h3>
      <p className="mt-3 text-sm leading-6 text-slate-600">
        AI will help organise your reminders, identify approaching deadlines
        and suggest when to complete important activities.
      </p>
      <div className="mt-4 rounded-lg bg-blue-50 p-3 text-sm text-blue-800">
        Smart reminder suggestions will be connected later.
      </div>
    </section>
  </>
)}

          
{activePage === 'Settings' && (
  <>
    <section>
      <h2 className="text-3xl font-bold tracking-tight text-slate-900">
        Settings
      </h2>
      <p className="mt-2 text-slate-500">
        Manage your account and personalise your LifeOps AI experience.
      </p>
    </section>

    <section className="rounded-xl border border-slate-200 bg-white p-6">
      <h3 className="text-lg font-semibold text-slate-900">
        Profile Information
      </h3>

      <div className="mt-5 grid gap-5 sm:grid-cols-2">
        <div>
          <label className="text-sm font-medium text-slate-700">
            Full Name
          </label>
          <input
            type="text"
            defaultValue="Karan Joshi"
            className="mt-2 w-full rounded-lg border border-slate-200 px-4 py-3 text-sm outline-none focus:border-blue-500"
          />
        </div>

        <div>
          <label className="text-sm font-medium text-slate-700">
            Email Address
          </label>
          <input
            type="email"
            defaultValue="karan@example.com"
            className="mt-2 w-full rounded-lg border border-slate-200 px-4 py-3 text-sm outline-none focus:border-blue-500"
          />
        </div>
      </div>

      <button className="mt-5 rounded-lg bg-slate-900 px-5 py-2.5 text-sm font-medium text-white hover:bg-slate-700">
        Save Changes
      </button>
    </section>

    <section className="rounded-xl border border-slate-200 bg-white p-6">
      <h3 className="text-lg font-semibold text-slate-900">
        Preferences
      </h3>

      <div className="mt-5 space-y-5">
        {[
          {
            title: 'Email Notifications',
            description: 'Receive updates about important activities.',
          },
          {
            title: 'Deadline Alerts',
            description: 'Get alerts for approaching deadlines.',
          },
          {
            title: 'AI Suggestions',
            description: 'Allow AI to suggest ways to organise your day.',
          },
        ].map((item) => (
          <label
            key={item.title}
            className="flex items-center justify-between gap-4 border-b border-slate-100 pb-4 last:border-0"
          >
            <div>
              <p className="text-sm font-semibold text-slate-800">
                {item.title}
              </p>
              <p className="mt-1 text-xs text-slate-500">
                {item.description}
              </p>
            </div>

            <input
              type="checkbox"
              defaultChecked
              className="h-4 w-4 accent-slate-900"
            />
          </label>
        ))}
      </div>
    </section>

    <section className="rounded-xl border border-slate-200 bg-white p-6">
      <h3 className="text-lg font-semibold text-slate-900">
        Appearance
      </h3>

      <p className="mt-2 text-sm text-slate-500">
        Choose how LifeOps AI looks on your device.
      </p>

      <div className="mt-4 flex flex-wrap gap-3">
        <button className="rounded-lg border border-slate-900 bg-slate-50 px-5 py-2 text-sm font-medium text-slate-900">
          Light Mode
        </button>
        <button className="rounded-lg border border-slate-200 px-5 py-2 text-sm text-slate-500">
          Dark Mode
        </button>
      </div>
    </section>

    <section className="rounded-xl border border-red-100 bg-white p-6">
      <h3 className="text-lg font-semibold text-red-700">
        Account Management
      </h3>
      <p className="mt-2 text-sm text-slate-500">
        Manage your account-related preferences.
      </p>
      <button className="mt-4 rounded-lg border border-red-200 px-5 py-2.5 text-sm font-medium text-red-600">
        Delete Account
      </button>
    </section>
  </>
)}


          <footer className="border-t border-slate-200 pt-5 text-center text-xs text-slate-400">
            © 2026 LifeOps AI. Your personal productivity workspace.
          </footer>
        </div>
      </main>
    </div>
  )
}

export default App
