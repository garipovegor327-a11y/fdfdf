import { useMemo, useState } from 'react';
import { Home, Blocks, Package, Shirt, Sparkles, Settings, Search, Play, Plus, Download, Crown, UserRound, ChevronDown, Gamepad2, HardDrive, Check, ExternalLink } from 'lucide-react';

type Tab = 'Главная'|'Моды'|'Ресурспаки'|'Скины'|'Украшения'|'Настройки';
const nav: {name:Tab; icon:any}[] = [
  {name:'Главная',icon:Home},{name:'Моды',icon:Blocks},{name:'Ресурспаки',icon:Package},
  {name:'Скины',icon:Shirt},{name:'Украшения',icon:Sparkles},{name:'Настройки',icon:Settings}
];
const initialCosmetics = ['Крылья феникса','Корона LUX','Неоновый плащ'];
export default function App() {
  const [tab,setTab] = useState<Tab>('Главная');
  const [nickname,setNickname] = useState('Player');
  const [version,setVersion] = useState('1.21.4');
  const [query,setQuery] = useState('');
  const [mods,setMods] = useState<any[]>([]);
  const [loading,setLoading] = useState(false);
  const [cosmetics,setCosmetics] = useState<string[]>(initialCosmetics);
  const [equipped,setEquipped] = useState<string[]>(['Крылья феникса']);
  const [skin,setSkin] = useState('Классический');
  const [ram,setRam] = useState(6);
  const [notice,setNotice] = useState('Добро пожаловать в LUX+');
  const filteredCosmetics = useMemo(()=>cosmetics.filter(x=>x.toLowerCase().includes(query.toLowerCase())),[cosmetics,query]);

  async function searchModrinth() {
    if (!query.trim()) return;
    setLoading(true);
    try {
      const r = await fetch(`https://api.modrinth.com/v2/search?query=${encodeURIComponent(query)}&limit=12&facets=${encodeURIComponent(JSON.stringify([['project_type:mod']]))}`);
      const data = await r.json(); setMods(data.hits || []);
      setNotice(`Найдено проектов: ${(data.hits || []).length}`);
    } catch { setNotice('Не удалось подключиться к Modrinth. Проверь интернет.'); }
    finally { setLoading(false); }
  }
  const toggleCosmetic=(item:string)=>setEquipped(old=>old.includes(item)?old.filter(x=>x!==item):[...old,item]);

  return <div className="shell">
    <aside className="sidebar">
      <div className="brand"><div className="brand-mark">L</div><div><b>LUX<span>+</span></b><small> MINECRAFT LAUNCHER</small></div></div>
      <div className="nav-label">МЕНЮ</div>
      <nav>{nav.map(({name,icon:Icon})=><button key={name} className={tab===name?'nav-item active':'nav-item'} onClick={()=>{setTab(name);setQuery('')}}><Icon size={18}/>{name}{name==='Украшения'&&<span className="nav-dot"/>}</button>)}</nav>
      <div className="sidebar-bottom"><div className="promo"><Crown size={18}/><b>LUX+ PROFILE</b><p>Твой стиль. Твои правила.</p><span>Эксклюзивные украшения</span></div><div className="user-mini"><div className="avatar">P</div><div><b>{nickname}</b><small>Участник LUX+</small></div><ChevronDown size={15}/></div></div>
    </aside>
    <main className="main">
      <header className="topbar"><div className="crumb">LUX+ <span>/</span> {tab}</div><div className="top-actions"><span className="online"><i/> Все системы работают</span><button className="icon-btn"><Settings size={17}/></button><div className="avatar small">P</div></div></header>
      <section className="content">
        {tab==='Главная'&&<><div className="hero"><div className="hero-copy"><div className="eyebrow"><span className="pulse"/> YOUR WORLD. YOUR STYLE.</div><h1>Твой Minecraft.<br/><em>Твои правила.</em></h1><p>Запускай любимые версии, собирай моды и создавай уникальный образ вместе с LUX+.</p><div className="hero-controls"><label className="version-select"><Gamepad2 size={17}/><select value={version} onChange={e=>setVersion(e.target.value)}>{['1.21.4','1.21.1','1.20.1','1.19.4','1.18.2','1.16.5'].map(v=><option>{v}</option>)}</select><ChevronDown size={14}/></label><button className="play-btn" onClick={()=>setNotice('Демо-режим: подключи игровой backend для запуска Minecraft.')}><Play size={18} fill="currentColor"/> ИГРАТЬ</button></div><div className="hero-foot"><span><HardDrive size={14}/> Java Edition</span><span>Версия {version}</span><span className="ready">Готов к запуску</span></div></div><div className="hero-art"><div className="orb orb1"/><div className="orb orb2"/><div className="cube">✦</div><div className="art-caption">CREATE YOUR<br/><b>OWN LEGACY</b></div><div className="art-chip"><Sparkles size={14}/> LUX+ COSMETICS</div></div></div>
          <div className="section-heading"><div><div className="eyebrow">WORKSPACE</div><h2>Быстрый доступ</h2></div><span className="muted">Всё необходимое — рядом</span></div><div className="quick-grid">{[{icon:Blocks,title:'Моды',desc:'Открой каталог Modrinth',action:'Моды',color:'purple'},{icon:Package,title:'Ресурспаки',desc:'Настрой визуальный стиль',action:'Ресурспаки',color:'blue'},{icon:Sparkles,title:'Украшения',desc:'Собери свой уникальный образ',action:'Украшения',color:'pink'}].map(({icon:Icon,title,desc,action,color})=><button className="quick-card" onClick={()=>setTab(action as Tab)}><div className={'quick-icon '+color}><Icon size={20}/></div><div><b>{title}</b><p>{desc}</p></div><ExternalLink size={15} className="arrow"/></button>)}</div>
          <div className="notice"><Sparkles size={17}/>{notice}</div>
        </>}
        {tab==='Моды'&&<><PageTitle eyebrow="MODRINTH INTEGRATION" title="Каталог модов" desc="Ищи проекты на Modrinth. Установка в игровую папку подключается отдельным модулем."/><SearchBar query={query} setQuery={setQuery} onSearch={searchModrinth} loading={loading}/><div className="results">{mods.map(m=><div className="result-card" key={m.project_id}><div className="mod-icon">{m.icon_url?<img src={m.icon_url}/>:<Blocks/>}</div><div className="result-info"><b>{m.title}</b><p>{m.description}</p><small>⬇ {m.downloads?.toLocaleString('ru-RU')||0} загрузок · {m.author}</small></div><a href={'https://modrinth.com/mod/'+m.slug} target="_blank" rel="noreferrer" className="outline-btn">Открыть <ExternalLink size={14}/></a></div>)}</div>{mods.length===0&&<Empty text="Введи название мода и нажми «Найти на Modrinth»."/>}</>}
        {tab==='Ресурспаки'&&<><PageTitle eyebrow="RESOURCE LIBRARY" title="Ресурспаки" desc="Управляй визуальным стилем Minecraft."/><div className="empty-panel"><Package size={32}/><h3>Твоя библиотека ресурсов</h3><p>Здесь появятся установленные ресурспаки. Подключение загрузчика и копирование файлов в resourcepacks добавим в игровом backend.</p><button className="primary-btn" onClick={()=>setNotice('Каталог ресурспаков — следующий этап интеграции Modrinth.')}> <Plus size={16}/> Добавить ресурспак</button></div></>}
        {tab==='Скины'&&<><PageTitle eyebrow="PLAYER IDENTITY" title="Мой скин" desc="Настрой внешний вид своего персонажа."/><div className="skin-layout"><div className="skin-preview"><div className="skin-person">🧍</div><span>ПРЕДПРОСМОТР</span></div><div className="settings-card"><h3>Текущий образ</h3><label className="field-label">Имя профиля</label><input value={nickname} onChange={e=>setNickname(e.target.value)} maxLength={16}/><label className="field-label">Скин</label><select value={skin} onChange={e=>setSkin(e.target.value)}><option>Классический</option><option>Загруженный скин</option></select><button className="primary-btn full" onClick={()=>setNotice('Профиль обновлён локально. Для синхронизации нужен аккаунт LUX+.')}><Check size={16}/> Сохранить</button><p className="hint">Загрузка PNG-файла и синхронизация с аккаунтом будут подключены в следующей версии.</p></div></div></>}
        {tab==='Украшения'&&<><PageTitle eyebrow="LUX+ COSMETICS" title="Твоя коллекция" desc="Выбирай аксессуары для своего персонажа."/><div className="cosmetic-grid">{cosmetics.map((c,i)=><div className="cosmetic-card"><div className="cosmetic-art">{['🪽','👑','🧥','🎩','✨'][i%5]}</div><b>{c}</b><small>Косметика LUX+</small><button className={equipped.includes(c)?'equipped-btn':'outline-btn'} onClick={()=>toggleCosmetic(c)}>{equipped.includes(c)?<><Check size={14}/> Надето</>:<><Plus size={14}/> Надеть</>}</button></div>)}</div><p className="hint">Сейчас выбор сохраняется только в интерфейсе. Чтобы другие игроки видели аксессуары надетыми на персонажа, потребуется клиентский Fabric-мод и сервер синхронизации LUX+.</p></>}
        {tab==='Настройки'&&<><PageTitle eyebrow="PREFERENCES" title="Настройки" desc="Настрой лаунчер под свой компьютер."/><div className="settings-card wide"><h3>Память Java</h3><p className="muted">Выделенная оперативная память для Minecraft</p><div className="ram-row"><input type="range" min="2" max="16" value={ram} onChange={e=>setRam(+e.target.value)}/><b>{ram} GB</b></div><label className="field-label">Никнейм</label><input value={nickname} onChange={e=>setNickname(e.target.value)} maxLength={16}/><label className="field-label">Версия по умолчанию</label><select value={version} onChange={e=>setVersion(e.target.value)}>{['1.21.4','1.21.1','1.20.1','1.19.4','1.18.2','1.16.5'].map(v=><option>{v}</option>)}</select><button className="primary-btn" onClick={()=>setNotice('Настройки интерфейса обновлены.')}>Сохранить настройки</button></div></>}
      </section>
      <footer>© 2026 LUX+ LAUNCHER <span>Сделано для игроков Minecraft</span><span className="build">BUILD 0.1.0 · DEMO</span></footer>
    </main>
  </div>;
}
function PageTitle({eyebrow,title,desc}:any){return <div className="page-title"><div className="eyebrow">{eyebrow}</div><h1>{title}</h1><p>{desc}</p></div>}
function SearchBar({query,setQuery,onSearch,loading}:any){return <div className="searchbar"><Search size={18}/><input placeholder="Поиск модов на Modrinth..." value={query} onChange={e=>setQuery(e.target.value)} onKeyDown={e=>e.key==='Enter'&&onSearch()}/><button className="primary-btn" onClick={onSearch} disabled={loading}>{loading?'Поиск...':'Найти на Modrinth'}</button></div>}
function Empty({text}:any){return <div className="empty-panel"><Search size={28}/><p>{text}</p></div>}
