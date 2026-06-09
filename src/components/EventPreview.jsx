const events = [
  {
    name: 'Congreso Creativo Latam',
    city: 'Santiago',
    date: '18 jun',
  },
  {
    name: 'Expo Musica Global',
    city: 'Buenos Aires',
    date: '04 ago',
  },
  {
    name: 'Summit Produccion 2026',
    city: 'Lima',
    date: '12 nov',
  },
]

function EventPreview() {
  return (
    <section className="events-panel" aria-labelledby="events-title">
      <div>
        <span className="eyebrow">Agenda</span>
        <h2 id="events-title">Eventos proximos</h2>
      </div>

      <div className="event-list">
        {events.map((event) => (
          <article className="event-item" key={event.name}>
            <div>
              <h3>{event.name}</h3>
              <p>{event.city}</p>
            </div>
            <span>{event.date}</span>
          </article>
        ))}
      </div>
    </section>
  )
}

export default EventPreview
