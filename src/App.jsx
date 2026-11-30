import { useEffect, useMemo, useState } from 'react';
import { Search, MapPin, BedDouble, Bath, CarFront, Heart, Menu, Home, KeyRound, Building2, ArrowRight, SlidersHorizontal, X, Camera, Plus, Trees, Waves, ShieldCheck, Phone, Mail, ChevronDown } from 'lucide-react';

const initialProperties = [
  { id:'demo-1', title:'Casa campestre con piscina y jardines', city:'Cajicá, Cundinamarca', price:1250000000, type:'Venta', beds:4, baths:5, area:320, tag:'Inspiración', image:'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1200&q=85', description:'Una propiedad de referencia para imaginar tu próximo hogar campestre.', demo:true },
  { id:'demo-2', title:'Casa contemporánea rodeada de verde', city:'La Calera, Cundinamarca', price:6800000, type:'Arriendo', beds:3, baths:3, area:210, tag:'Naturaleza', image:'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=85', description:'Espacios luminosos y conexión con la naturaleza.', demo:true },
  { id:'demo-3', title:'Apartamento luminoso con terraza', city:'Bogotá, Colombia', price:590000000, type:'Venta', beds:3, baths:2, area:118, tag:'Ciudad', image:'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1200&q=85', description:'Un ejemplo de publicación urbana.', demo:true }
];
const money = (v,t) => '$' + new Intl.NumberFormat('es-CO').format(v) + (t === 'Arriendo' ? ' / mes' : '');
const readSaved = (key, fallback) => { try { return JSON.parse(localStorage.getItem(key)) ?? fallback; } catch { return fallback; } };
const writeSaved = (key, value) => { try { localStorage.setItem(key, JSON.stringify(value)); return true; } catch { return false; } };

function App() {
  const [properties,setProperties] = useState(() => readSaved('rvf-properties', initialProperties));
  const [mode,setMode] = useState('Todos');
  const [query,setQuery] = useState('');
  const [saved,setSaved] = useState(() => readSaved('rvf-favorites', []));
  const [showForm,setShowForm] = useState(false);
  const [showLogin,setShowLogin] = useState(false);
  const [selected,setSelected] = useState(null);
  const [mobileOpen,setMobileOpen] = useState(false);
  const [notice,setNotice] = useState('');
  const [form,setForm] = useState({title:'',city:'',type:'Venta',price:'',beds:'',baths:'',area:'',description:'',contact:'',photos:[]});

  useEffect(()=>{ if(!writeSaved('rvf-properties',properties)) setNotice('El almacenamiento de este navegador está lleno. Tus cambios recientes podrían no conservarse; reduce el tamaño o la cantidad de fotografías.'); },[properties]);
  useEffect(()=>{ if(!writeSaved('rvf-favorites',saved)) setNotice('No fue posible guardar tus favoritos en este navegador.'); },[saved]);
  const filtered = useMemo(()=>properties.filter(p=>(mode==='Todos'||p.type===mode)&&[p.title,p.city].join(' ').toLowerCase().includes(query.toLowerCase())),[properties,mode,query]);

  const updateForm = (e) => setForm(f=>({...f,[e.target.name]:e.target.value}));
  const addPhotos = async (e) => {
    const files = Array.from(e.target.files || []).filter(file=>file.type.startsWith('image/'));
    const remaining = 10-form.photos.length;
    const chosen = files.slice(0,remaining);
    if(files.length>remaining) setNotice('Puedes agregar máximo 10 fotografías por inmueble.');
    const currentBytes = form.photos.reduce((sum,src)=>sum+Math.ceil(src.length*0.75),0);
    const selectedBytes = chosen.reduce((sum,file)=>sum+file.size,0);
    if(currentBytes+selectedBytes>2500000){
      setNotice('Para guardar el borrador en este dispositivo, el conjunto de fotos debe pesar máximo 2,5 MB. Elige imágenes más livianas.');
      e.target.value='';
      return;
    }
    try {
      const photos = await Promise.all(chosen.map(file=>new Promise((resolve,reject)=>{
        const reader=new FileReader();
        reader.onload=()=>resolve(reader.result);
        reader.onerror=()=>reject(new Error('No se pudo leer una fotografía.'));
        reader.readAsDataURL(file);
      })));
      setForm(f=>({...f,photos:[...f.photos,...photos].slice(0,10)}));
    } catch {
      setNotice('No pudimos cargar una de las fotografías. Intenta nuevamente.');
    }
    e.target.value='';
  };
  const submitListing = (e) => {
    e.preventDefault();
    const item={...form,id:'local-'+Date.now(),price:Number(form.price),beds:Number(form.beds||0),baths:Number(form.baths||0),area:Number(form.area||0),image:form.photos[0]||'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1200&q=85',demo:false,description:form.description};
    setProperties(p=>[item,...p]); setShowForm(false);
    setNotice('Tu anuncio quedó guardado en este dispositivo como borrador de demostración. Para publicarlo para todos debemos conectar la base de datos y el pago.');
    setForm({title:'',city:'',type:'Venta',price:'',beds:'',baths:'',area:'',description:'',contact:'',photos:[]});
    setTimeout(()=>document.getElementById('explorar')?.scrollIntoView({behavior:'smooth'}),100);
  };

  return <div className="app">
    <header className="nav">
      <a className="brand" href="#inicio"><span className="brand-icon"><Home size={21}/></span><span>HABITARA<small>INMOBILIARIA EN COLOMBIA</small></span></a>
      <nav className={mobileOpen?'nav-open':''}><a href="#explorar" onClick={()=>setMobileOpen(false)}>Explorar</a><a href="#experiencia" onClick={()=>setMobileOpen(false)}>Nuestra esencia</a><button onClick={()=>{setShowForm(true);setMobileOpen(false)}}>Publicar inmueble</button></nav>
      <div className="nav-actions"><button className="login" onClick={()=>setShowLogin(true)}>Ingresar</button><button className="publish" onClick={()=>setShowForm(true)}>Publicar inmueble <ArrowRight size={16}/></button></div>
      <button className="mobile-menu" aria-label="Abrir menú" onClick={()=>setMobileOpen(v=>!v)}>{mobileOpen?<X/>:<Menu/>}</button>
    </header>

    <main id="inicio">
      <section className="hero">
        <div className="hero-shade"></div>
        <div className="hero-content">
          <span className="eyebrow">EL LUGAR QUE IMAGINAS, MÁS CERCA</span>
          <h1>Vive rodeado de<br/><em>naturaleza y bienestar.</em></h1>
          <p>Encuentra ese hogar especial. Compra, vende o arrienda inmuebles en Colombia con una experiencia sencilla.</p>
          <div className="search-panel">
            <div className="tabs">{['Todos','Venta','Arriendo'].map(t=><button key={t} className={mode===t?'active':''} onClick={()=>setMode(t)}>{t}</button>)}</div>
            <div className="search-row"><MapPin size={19}/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Ciudad, municipio o zona"/><button className="search-btn" onClick={()=>document.getElementById('explorar').scrollIntoView({behavior:'smooth'})}><Search size={18}/> Buscar</button></div>
          </div>
          <div className="hero-note"><Trees size={15}/> Espacios para vivir tus mejores momentos</div>
        </div>
        <div className="hero-bottom"><span>COLOMBIA · HOGARES · FINCAS · APARTAMENTOS</span><span>ENCUENTRA TU PRÓXIMO LUGAR</span></div>
      </section>

      <section className="benefits" id="experiencia">
        <div><span className="benefit-icon"><Search/></span><b>Busca gratis</b><small>Explora inmuebles sin costo.</small></div>
        <div><span className="benefit-icon"><KeyRound/></span><b>Publica tu propiedad</b><small>Presenta tu inmueble a nuevos interesados.</small></div>
        <div><span className="benefit-icon"><ShieldCheck/></span><b>Una experiencia clara</b><small>Información organizada para decidir mejor.</small></div>
      </section>

      <section className="nature-story">
        <div className="nature-copy"><span className="eyebrow dark">MÁS QUE UNA PROPIEDAD</span><h2>Un entorno que<br/><em>te hace sentir en casa.</em></h2><p>Desde una finca rodeada de árboles y jardines hasta un apartamento en la ciudad, aquí comienza la búsqueda de un lugar para tu próxima historia.</p><div className="nature-points"><span><Waves/> Piscinas y espacios abiertos</span><span><Trees/> Jardines y zonas verdes</span><span><Home/> Hogares para cada estilo de vida</span></div></div>
        <div className="nature-photos"><div className="nature-photo main-photo"></div><div className="nature-photo pool-photo"></div><div className="nature-caption">Naturaleza, tranquilidad y espacios para disfrutar.</div></div>
      </section>

      <section className="listings" id="explorar">
        <div className="section-heading"><div><span className="eyebrow dark">OPORTUNIDADES PARA TI</span><h2>Inmuebles que inspiran</h2><p>Explora las propiedades disponibles y encuentra la indicada.</p></div><span className="result-count">{filtered.length} resultados</span></div>
        <div className="listing-tools"><div className="quick-filters">{['Todos','Venta','Arriendo'].map(t=><button key={t} className={mode===t?'chosen':''} onClick={()=>setMode(t)}>{t}</button>)}</div><label className="inline-search"><Search size={16}/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Buscar por ciudad o inmueble"/></label></div>
        <div className="property-grid">{filtered.map(p=><article className="property" key={p.id}>
          <button className="property-image" style={{backgroundImage:`url("${p.image}")`}} onClick={()=>setSelected(p)} aria-label={'Ver '+p.title}>{p.tag&&<span className="tag">{p.tag}</span>}<span className="type">{p.type}</span></button>
          <button className={'heart '+(saved.includes(p.id)?'selected':'')} aria-label="Guardar inmueble" onClick={()=>setSaved(s=>s.includes(p.id)?s.filter(x=>x!==p.id):[...s,p.id])}><Heart size={19} fill={saved.includes(p.id)?'currentColor':'none'}/></button>
          <div className="property-info"><span className="location"><MapPin size={14}/>{p.city}</span><h3>{p.title}</h3><strong className="price">{money(p.price,p.type)}</strong><div className="details"><span><BedDouble/>{p.beds} hab.</span><span><Bath/>{p.baths} baños</span><span><CarFront/>{p.area} m²</span></div><button className="detail-link" onClick={()=>setSelected(p)}>Ver detalles <ArrowRight size={15}/></button>{p.demo&&<small className="demo-label">Propiedad de muestra</small>}</div>
        </article>)}</div>
        {filtered.length===0&&<div className="empty">No encontramos inmuebles con esa búsqueda. Intenta con otra ciudad o zona.</div>}
      </section>

      <section className="publish-banner" id="publicar"><div><span className="eyebrow">¿TIENES UN INMUEBLE?</span><h2>Tu propiedad merece<br/>ser encontrada.</h2><p>Prepara tu anuncio con fotografías y los datos principales de tu inmueble.</p></div><div className="publish-side"><span className="publish-price">$20.000 COP</span><small>Tarifa prevista por publicación</small><button onClick={()=>setShowForm(true)}>Comenzar publicación <ArrowRight size={17}/></button></div></section>
    </main>
    <footer><a className="brand footer-brand" href="#inicio"><span className="brand-icon"><Home size={20}/></span><span>HABITARA<small>INMOBILIARIA EN COLOMBIA</small></span></a><span>© 2026 HABITARA · Colombia</span><a href="mailto:soporte@rentovendofacil.com">Contacto</a></footer>

    {notice&&<div className="notice" role="status"><span>{notice}</span><button onClick={()=>setNotice('')}><X size={16}/></button></div>}
    {showForm&&<div className="modal-backdrop" onMouseDown={e=>{if(e.target===e.currentTarget)setShowForm(false)}}><section className="modal listing-modal"><button className="modal-close" onClick={()=>setShowForm(false)}><X/></button><span className="eyebrow dark">PUBLICA TU PROPIEDAD</span><h2>Cuéntanos sobre tu inmueble</h2><p className="modal-intro">Completa los datos para preparar tu anuncio. Máximo 10 fotografías.</p><form onSubmit={submitListing}>
      <label>Nombre del inmueble<input name="title" value={form.title} onChange={updateForm} required placeholder="Ej. Finca con piscina y caballerizas"/></label>
      <label>Ciudad o municipio<input name="city" value={form.city} onChange={updateForm} required placeholder="Ej. Villeta, Cundinamarca"/></label>
      <div className="form-grid"><label>Tipo<select name="type" value={form.type} onChange={updateForm}><option>Venta</option><option>Arriendo</option></select></label><label>Precio en COP<input name="price" type="number" min="1" value={form.price} onChange={updateForm} required placeholder="Ej. 450000000"/></label><label>Habitaciones<input name="beds" type="number" min="0" value={form.beds} onChange={updateForm} placeholder="0"/></label><label>Baños<input name="baths" type="number" min="0" value={form.baths} onChange={updateForm} placeholder="0"/></label><label>Área en m²<input name="area" type="number" min="0" value={form.area} onChange={updateForm} placeholder="0"/></label><label>Teléfono de contacto<input name="contact" value={form.contact} onChange={updateForm} required placeholder="Tu número de contacto"/></label></div>
      <label>Descripción<textarea name="description" value={form.description} onChange={updateForm} rows="3" placeholder="Describe las características de tu propiedad"/></label>
      <div className="upload-area"><Camera/><div><b>Fotografías del inmueble</b><small>{form.photos.length} de 10 fotografías seleccionadas</small></div><label className="upload-button">Agregar fotos<input type="file" accept="image/*" multiple onChange={addPhotos} disabled={form.photos.length>=10}/></label></div>
      {form.photos.length>0&&<div className="photo-preview">{form.photos.map((src,i)=><div key={i}><img src={src} alt={'Foto '+(i+1)}/><button type="button" onClick={()=>setForm(f=>({...f,photos:f.photos.filter((_,n)=>n!==i)}))}><X size={13}/></button></div>)}</div>}
      <p className="payment-note">La tarifa prevista es de $20.000 COP por anuncio. El cobro en línea y la publicación pública se habilitarán al conectar el servicio de pagos y la base de datos.</p>
      <button className="submit-button" type="submit">Guardar borrador <ArrowRight size={17}/></button>
    </form></section></div>}
    {showLogin&&<div className="modal-backdrop" onMouseDown={e=>{if(e.target===e.currentTarget)setShowLogin(false)}}><section className="modal login-modal"><button className="modal-close" onClick={()=>setShowLogin(false)}><X/></button><span className="eyebrow dark">BIENVENIDO</span><h2>Acceso a tu cuenta</h2><p>El registro y el inicio de sesión estarán disponibles cuando conectemos el servicio seguro de usuarios.</p><button className="submit-button" onClick={()=>setShowLogin(false)}>Entendido</button></section></div>}
    {selected&&<div className="modal-backdrop" onMouseDown={e=>{if(e.target===e.currentTarget)setSelected(null)}}><section className="modal detail-modal"><button className="modal-close" onClick={()=>setSelected(null)}><X/></button><img className="detail-cover" src={selected.image} alt={selected.title}/><span className="eyebrow dark">{selected.type.toUpperCase()}</span><h2>{selected.title}</h2><p className="location"><MapPin size={15}/>{selected.city}</p><strong className="price">{money(selected.price,selected.type)}</strong><p>{selected.description||'Consulta con el anunciante para conocer más detalles de esta propiedad.'}</p>{selected.demo?<small className="demo-label">Este es un inmueble ilustrativo, no un anuncio real.</small>:<p className="payment-note">Borrador guardado en este dispositivo. Para recibir contactos y publicar a nivel nacional debemos habilitar tu cuenta.</p>}<button className="submit-button" onClick={()=>setSelected(null)}>Cerrar</button></section></div>}
  </div>;
}
export default App;