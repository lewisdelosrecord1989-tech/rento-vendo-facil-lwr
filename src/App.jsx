import { useMemo, useState } from 'react';
import { Search, MapPin, BedDouble, Bath, CarFront, Heart, Menu, Home, KeyRound, Building2, ArrowRight, SlidersHorizontal } from 'lucide-react';

const properties = [
  { id: 1, title: 'Casa campestre con piscina privada', city: 'Cajicá, Cundinamarca', price: 1250000000, type: 'Venta', beds: 4, baths: 5, area: 320, tag: 'Destacado', image: 'https://images.unsplash.com/photo-160059해?auto=format&fit=crop&w=1200&q=85' },
  { id: 2, title: 'Moderna casa rodeada de naturaleza', city: 'La Calera, Cundinamarca', price: 6800000, type: 'Arriendo', beds: 3, baths: 3, area: 210, tag: 'Nuevo', image: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=85' },
  { id: 3, title: 'Apartamento luminoso con terraza', city: 'Bogotá, Colombia', price: 590000000, type: 'Venta', beds: 3, baths: 2, area: 118, tag: '', image: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1200&q=85' }
];

const money = (value, type) => type === 'Arriendo'
  ? '$' + new Intl.NumberFormat('es-CO').format(value) + ' / mes'
  : '$' + new Intl.NumberFormat('es-CO').format(value);

function App() {
  const [mode, setMode] = useState('Todos');
  const [query, setQuery] = useState('');
  const [saved, setSaved] = useState([]);
  const filtered = useMemo(() => properties.filter(p =>
    (mode === 'Todos' || p.type === mode) &&
    (p.title + p.city).toLowerCase().includes(query.toLowerCase())
  ), [mode, query]);

  return <div className="app">
    <header className="nav">
      <a className="brand" href="#"><span className="brand-icon"><Home size={21}/></span><span>RENTO VENDO <b>FÁCIL</b><small>LWR · INMOBILIARIA</small></span></a>
      <nav><a href="#explorar">Explorar</a><a href="#como-funciona">Cómo funciona</a><a href="#publicar">Publicar inmueble</a></nav>
      <div className="nav-actions"><button className="login">Ingresar</button><a className="publish" href="#publicar">Publicar gratis <ArrowRight size={16}/></a></div>
      <button className="mobile-menu" aria-label="Abrir menú"><Menu/></button>
    </header>

    <main>
      <section className="hero">
        <div className="hero-shade"></div>
        <div className="hero-content">
          <span className="eyebrow">TU PRÓXIMO CAPÍTULO COMIENZA AQUÍ</span>
          <h1>Encuentra el lugar<br/>donde <em>todo sucede.</em></h1>
          <p>Compra, vende o arrienda inmuebles en Colombia de manera fácil, segura y directa.</p>
          <div className="search-panel">
            <div className="tabs">{['Todos','Venta','Arriendo'].map(t=><button key={t} className={mode===t?'active':''} onClick={()=>setMode(t)}>{t}</button>)}</div>
            <div className="search-row"><MapPin size={19}/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="¿En qué ciudad o zona estás buscando?"/><button className="search-btn" onClick={()=>document.getElementById('explorar').scrollIntoView({behavior:'smooth'})}><Search size={18}/> Buscar</button></div>
          </div>
          <div className="hero-note">✦ Encuentra espacios para vivir tus mejores momentos</div>
        </div>
        <div className="hero-bottom"><span>INMUEBLES SELECCIONADOS EN COLOMBIA</span><span>HOGARES · INVERSIÓN · OPORTUNIDADES</span></div>
      </section>

      <section className="benefits" id="como-funciona">
        <div><span className="benefit-icon"><Search/></span><b>Busca sin costo</b><small>Explora inmuebles gratis y a tu ritmo.</small></div>
        <div><span className="benefit-icon"><KeyRound/></span><b>Trato directo</b><small>Conecta con quienes publican.</small></div>
        <div><span className="benefit-icon"><Building2/></span><b>En toda Colombia</b><small>Opciones para cada proyecto de vida.</small></div>
      </section>

      <section className="listings" id="explorar">
        <div className="section-heading"><div><span className="eyebrow dark">OPORTUNIDADES PARA TI</span><h2>Inmuebles que inspiran</h2><p>Descubre espacios que pueden convertirse en tu próximo hogar.</p></div><button className="filter"><SlidersHorizontal size={17}/> Filtros</button></div>
        <div className="property-grid">{filtered.map(p=><article className="property" key={p.id}>
          <div className="property-image" style={{backgroundImage:`url("${p.image}")`}}>{p.tag&&<span className="tag">{p.tag}</span>}<button className={'heart '+(saved.includes(p.id)?'selected':'')} aria-label="Guardar inmueble" onClick={()=>setSaved(s=>s.includes(p.id)?s.filter(x=>x!==p.id):[...s,p.id])}><Heart size={19} fill={saved.includes(p.id)?'currentColor':'none'}/></button><span className="type">{p.type}</span></div>
          <div className="property-info"><span className="location"><MapPin size={14}/>{p.city}</span><h3>{p.title}</h3><strong className="price">{money(p.price,p.type)}</strong><div className="details"><span><BedDouble/>{p.beds} hab.</span><span><Bath/>{p.baths} baños</span><span><CarFront/>{p.area} m²</span></div></div>
        </article>)}</div>
        {filtered.length===0&&<div className="empty">No encontramos resultados con esa búsqueda. Prueba con otra ciudad o zona.</div>}
        <p className="demo-note">Vista inicial de demostración: los inmuebles mostrados son ejemplos y no anuncios reales.</p>
      </section>

      <section className="publish-banner" id="publicar"><div><span className="eyebrow">¿TIENES UN INMUEBLE?</span><h2>Tu propiedad merece<br/>ser encontrada.</h2><p>Publica tu inmueble y llega a personas que buscan su próximo lugar.</p></div><div className="publish-side"><span className="publish-price">$20.000 COP</span><small>Valor inicial por publicación</small><a href="mailto:contacto@rentovendofacil.com">Quiero publicar <ArrowRight size={17}/></a></div></section>
    </main>
    <footer><a className="brand footer-brand" href="#"><span className="brand-icon"><Home size={20}/></span><span>RENTO VENDO <b>FÁCIL</b><small>LWR · INMOBILIARIA</small></span></a><span>© 2026 Rento Vendo Fácil LWR · Colombia</span></footer>
  </div>;
}

export default App;