// Dependency-free adaptation of the shadcn combobox interaction for Mintlify MDX.
export const VoiceUsageCountrySelect = ({ locale = 'en', label, value, countries, onChange, disabled = false, searchable = true, compact = false }) => {
  const language = ['en', 'es', 'pt', 'tr'].includes(locale) ? locale : 'en';
  const formatLocale = { en: 'en-US', es: 'es-ES', pt: 'pt-BR', tr: 'tr-TR' }[language];
  const copy = {
    "en": {
      "Loading countries…": "Loading countries…",
      "No country found.": "No country found.",
      "Search country…": "Search country…",
      "Search {label}": "Search {label}",
      "Select a country": "Select a country"
    },
    "es": {
      "Loading countries…": "Cargando países…",
      "No country found.": "No se encontró ningún país.",
      "Search country…": "Buscar país…",
      "Search {label}": "Buscar: {label}",
      "Select a country": "Selecciona un país"
    },
    "pt": {
      "Loading countries…": "Carregando países…",
      "No country found.": "Nenhum país encontrado.",
      "Search country…": "Pesquisar país…",
      "Search {label}": "Pesquisar: {label}",
      "Select a country": "Selecione um país"
    },
    "tr": {
      "Loading countries…": "Ülkeler yükleniyor…",
      "No country found.": "Ülke bulunamadı.",
      "Search country…": "Ülke ara…",
      "Search {label}": "Ara: {label}",
      "Select a country": "Bir ülke seçin"
    }
  }[language];
  const t = (text, values = {}) => (copy[text] || text).replace(/\{(\w+)\}/g, (_, key) => values[key] ?? `{${key}}`);

  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [highlighted, setHighlighted] = useState(0);
  const root = useRef(null);
  const trigger = useRef(null);
  const searchInput = useRef(null);
  const list = useRef(null);
  const id = `voice-pricing-${label.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`;
  const matches = countries.filter(item => `${item.name} ${item.searchName || ''} ${item.code}`.toLocaleLowerCase(formatLocale).includes(query.trim().toLocaleLowerCase(formatLocale)));
  const selected = countries.find(item => item.code === value);
  const display = item => compact ? item.name : `${item.name} (${item.code})`;
  const close = (restoreFocus = false) => { setOpen(false); if (restoreFocus) trigger.current?.focus(); };
  const choose = item => { onChange(item.code); close(true); };
  const show = () => { setQuery(''); setHighlighted(Math.max(0, countries.findIndex(item => item.code === value))); setOpen(true); };
  useEffect(() => {
    if (!open) return;
    if (searchable) searchInput.current?.focus();
    const outside = event => { if (!root.current?.contains(event.target)) setOpen(false); };
    document.addEventListener('pointerdown', outside);
    return () => document.removeEventListener('pointerdown', outside);
  }, [open, searchable]);
  useEffect(() => { if (disabled) setOpen(false); }, [disabled]);
  useEffect(() => {
    if (open) list.current?.children[highlighted]?.scrollIntoView({ block: 'nearest' });
  }, [open, highlighted, query]);
  const keys = event => {
    if (event.key === 'Escape') { event.preventDefault(); close(true); }
    else if (event.key === 'Tab') close();
    else if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
      event.preventDefault();
      if (!open) show();
      else setHighlighted(index => Math.max(0, Math.min(matches.length - 1, index + (event.key === 'ArrowDown' ? 1 : -1))));
    } else if (event.key === 'Enter' && open) {
      event.preventDefault();
      if (matches[highlighted]) choose(matches[highlighted]);
    }
  };
  return <div ref={root} className={compact ? 'min-w-0' : 'w-full min-w-0'} style={{ position: 'relative' }} onKeyDown={keys} onBlur={event => { if (!event.currentTarget.contains(event.relatedTarget)) close(); }}>
    <span id={`${id}-label`} className="mb-2 block text-sm font-medium text-zinc-900 dark:text-zinc-100">{label}</span>
    <button ref={trigger} type="button" role="combobox" aria-labelledby={`${id}-label`} aria-expanded={open} aria-controls={`${id}-list`} aria-haspopup="listbox" aria-activedescendant={open && !searchable && matches[highlighted] ? `${id}-${matches[highlighted].code}` : undefined} disabled={disabled} onClick={() => open ? close() : show()} className="flex w-full items-center justify-between gap-4 rounded-md border border-zinc-300 bg-white px-3 py-2.5 text-left text-sm font-normal text-zinc-900 shadow-sm hover:bg-zinc-50 focus:outline-none focus:ring-2 focus:ring-green-600 disabled:cursor-not-allowed disabled:opacity-50 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-100 dark:hover:bg-zinc-800" style={{ minWidth: compact ? '128px' : undefined, cursor: disabled ? 'not-allowed' : 'pointer' }}>
      <span className="truncate">{selected ? display(selected) : disabled ? t("Loading countries…") : t("Select a country")}</span>
      <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={{ flexShrink: 0, opacity: 0.6 }}><path d="m7 9 5-5 5 5m-10 6 5 5 5-5" strokeLinecap="round" strokeLinejoin="round" /></svg>
    </button>
    {open && <div className="rounded-md border border-zinc-200 bg-white p-1 text-zinc-950 shadow-lg dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-100" style={{ position: 'absolute', top: '100%', left: 0, width: '100%', minWidth: compact ? '128px' : undefined, marginTop: '6px', zIndex: 50 }}>
      {searchable && <div className="flex items-center gap-2 border-b border-zinc-200 px-2 dark:border-zinc-700">
        <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={{ flexShrink: 0, opacity: 0.5 }}><circle cx="11" cy="11" r="7" /><path d="m16 16 4 4" /></svg>
        <input ref={searchInput} role="combobox" aria-label={t("Search {label}", { label })} aria-controls={`${id}-list`} aria-expanded={open} aria-autocomplete="list" aria-activedescendant={matches[highlighted] ? `${id}-${matches[highlighted].code}` : undefined} placeholder={t("Search country…")} value={query} onChange={event => { setQuery(event.target.value); setHighlighted(0); }} className="w-full bg-transparent py-3 text-sm outline-none placeholder:text-zinc-500" style={{ border: 0, boxShadow: 'none', color: 'inherit' }} />
      </div>}
      <div ref={list} id={`${id}-list`} role="listbox" aria-labelledby={`${id}-label`} className="py-1" style={{ maxHeight: '240px', overflowY: 'auto', overscrollBehavior: 'contain' }}>
        {matches.map((item, index) => <div key={item.code} id={`${id}-${item.code}`} role="option" aria-selected={item.code === value} onMouseDown={event => event.preventDefault()} onMouseMove={() => setHighlighted(index)} onClick={() => choose(item)} className={`flex cursor-pointer items-center gap-2 rounded-sm px-2 py-2 text-sm ${highlighted === index ? 'bg-zinc-100 text-zinc-900 dark:bg-zinc-800 dark:text-zinc-100' : ''}`}>
          <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={{ flexShrink: 0, opacity: item.code === value ? 1 : 0 }}><path d="m5 12 4 4L19 6" strokeLinecap="round" strokeLinejoin="round" /></svg>
          <span>{display(item)}</span>
        </div>)}
      </div>
      {!matches.length && <p role="status" className="px-3 py-5 text-center text-sm text-zinc-500">{t("No country found.")}</p>}
    </div>}
  </div>;
};

export const VoiceUsagePricing = ({ locale = 'en', apiUrl = 'https://cerberus.eazybe.com/prod/api/v2/virtual-numbers/public/pricing' }) => {
  const language = ['en', 'es', 'pt', 'tr'].includes(locale) ? locale : 'en';
  const formatLocale = { en: 'en-US', es: 'es-ES', pt: 'pt-BR', tr: 'tr-TR' }[language];
  const copy = {
    "en": {
      "Call rate checker": "Call rate checker",
      "Call within the same country": "Call within the same country",
      "Check calling rates": "Check calling rates",
      "Check rates": "Check rates",
      "Checking rates for {from} → {to}…": "Checking rates for {from} → {to}…",
      "Checking rates…": "Checking rates…",
      "Choose your Voice Number country and where you want to call. Shown rates are Eazybe starting prices, before tax.": "Choose your Voice Number country and where you want to call. Shown rates are Eazybe starting prices, before tax.",
      "Countries are temporarily unavailable. Please retry.": "Countries are temporarily unavailable. Please retry.",
      "Currency": "Currency",
      "Destination country": "Destination country",
      "Incoming SMS": "Incoming SMS",
      "Incoming calls": "Incoming calls",
      "Incoming rates apply to your Voice Number country. Changing the outgoing destination does not change the incoming rate.": "Incoming rates apply to your Voice Number country. Changing the outgoing destination does not change the incoming rate.",
      "Indian Voice Numbers can call India only.": "Indian Voice Numbers can call India only.",
      "Live rates are temporarily unavailable. Showing last known rates; refresh later.": "Live rates are temporarily unavailable. Showing last known rates; refresh later.",
      "Loading countries…": "Loading countries…",
      "Outgoing calls": "Outgoing calls",
      "Per received message part, where supported.": "Per received message part, where supported.",
      "Rates are temporarily unavailable for this route. Please try again.": "Rates are temporarily unavailable for this route. Please try again.",
      "Rates could not be verified. Please try again.": "Rates could not be verified. Please try again.",
      "Rates updated: {date}. Recording is included in call prices. INR uses the current exchange rate; unavailable prices are not zero. Final wallet charges depend on billed usage and taxes.": "Rates updated: {date}. Recording is included in call prices. INR uses the current exchange rate; unavailable prices are not zero. Final wallet charges depend on billed usage and taxes.",
      "Received on your {country} number": "Received on your {country} number",
      "Refresh rates": "Refresh rates",
      "Retry": "Retry",
      "Starting rate ({currency})": "Starting rate ({currency})",
      "The rate lookup timed out. Please try again.": "The rate lookup timed out. Please try again.",
      "Too many pricing requests. Please wait a minute and try again.": "Too many pricing requests. Please wait a minute and try again.",
      "Unavailable": "Unavailable",
      "Usage": "Usage",
      "Voice Number country": "Voice Number country",
      "minute": "minute",
      "part": "part"
    },
    "es": {
      "Call rate checker": "Consulta de tarifas de llamadas",
      "Call within the same country": "Llamar dentro del mismo país",
      "Check calling rates": "Consulta las tarifas de llamadas",
      "Check rates": "Consultar tarifas",
      "Checking rates for {from} → {to}…": "Consultando tarifas de {from} → {to}…",
      "Checking rates…": "Consultando tarifas…",
      "Choose your Voice Number country and where you want to call. Shown rates are Eazybe starting prices, before tax.": "Selecciona el país de tu Voice Number y el destino de la llamada. Las tarifas mostradas son precios iniciales de Eazybe, sin impuestos.",
      "Countries are temporarily unavailable. Please retry.": "Los países no están disponibles temporalmente. Vuelve a intentarlo.",
      "Currency": "Moneda",
      "Destination country": "País de destino",
      "Incoming SMS": "SMS entrantes",
      "Incoming calls": "Llamadas entrantes",
      "Incoming rates apply to your Voice Number country. Changing the outgoing destination does not change the incoming rate.": "Las tarifas entrantes corresponden al país de tu Voice Number. Cambiar el destino de las llamadas salientes no modifica la tarifa entrante.",
      "Indian Voice Numbers can call India only.": "Los Voice Numbers de India solo pueden llamar a India.",
      "Live rates are temporarily unavailable. Showing last known rates; refresh later.": "Las tarifas en tiempo real no están disponibles temporalmente. Se muestran las últimas tarifas conocidas; actualiza más tarde.",
      "Loading countries…": "Cargando países…",
      "Outgoing calls": "Llamadas salientes",
      "Per received message part, where supported.": "Por segmento de mensaje recibido, donde esté disponible.",
      "Rates are temporarily unavailable for this route. Please try again.": "Las tarifas para esta ruta no están disponibles temporalmente. Vuelve a intentarlo.",
      "Rates could not be verified. Please try again.": "No se pudieron verificar las tarifas. Vuelve a intentarlo.",
      "Rates updated: {date}. Recording is included in call prices. INR uses the current exchange rate; unavailable prices are not zero. Final wallet charges depend on billed usage and taxes.": "Tarifas actualizadas: {date}. La grabación está incluida en el precio de las llamadas. INR usa el tipo de cambio actual; los precios no disponibles no son cero. Los cargos finales del monedero dependen del uso facturado y de los impuestos.",
      "Received on your {country} number": "Recibidas en tu número de {country}",
      "Refresh rates": "Actualizar tarifas",
      "Retry": "Reintentar",
      "Starting rate ({currency})": "Tarifa inicial ({currency})",
      "The rate lookup timed out. Please try again.": "La consulta de tarifas agotó el tiempo de espera. Vuelve a intentarlo.",
      "Too many pricing requests. Please wait a minute and try again.": "Demasiadas consultas de precios. Espera un minuto y vuelve a intentarlo.",
      "Unavailable": "No disponible",
      "Usage": "Uso",
      "Voice Number country": "País de tu Voice Number",
      "minute": "minuto",
      "part": "segmento"
    },
    "pt": {
      "Call rate checker": "Consulta de tarifas de chamadas",
      "Call within the same country": "Ligar dentro do mesmo país",
      "Check calling rates": "Consulte as tarifas de chamadas",
      "Check rates": "Consultar tarifas",
      "Checking rates for {from} → {to}…": "Consultando tarifas de {from} → {to}…",
      "Checking rates…": "Consultando tarifas…",
      "Choose your Voice Number country and where you want to call. Shown rates are Eazybe starting prices, before tax.": "Escolha o país do seu Voice Number e para onde deseja ligar. As tarifas exibidas são preços iniciais do Eazybe, sem impostos.",
      "Countries are temporarily unavailable. Please retry.": "Os países estão temporariamente indisponíveis. Tente novamente.",
      "Currency": "Moeda",
      "Destination country": "País de destino",
      "Incoming SMS": "SMS recebidos",
      "Incoming calls": "Chamadas recebidas",
      "Incoming rates apply to your Voice Number country. Changing the outgoing destination does not change the incoming rate.": "As tarifas de recebimento se aplicam ao país do seu Voice Number. Alterar o destino das chamadas realizadas não muda a tarifa de recebimento.",
      "Indian Voice Numbers can call India only.": "Voice Numbers da Índia só podem ligar para a Índia.",
      "Live rates are temporarily unavailable. Showing last known rates; refresh later.": "As tarifas em tempo real estão temporariamente indisponíveis. Mostrando as últimas tarifas conhecidas; atualize mais tarde.",
      "Loading countries…": "Carregando países…",
      "Outgoing calls": "Chamadas realizadas",
      "Per received message part, where supported.": "Por segmento de mensagem recebida, onde houver suporte.",
      "Rates are temporarily unavailable for this route. Please try again.": "As tarifas para esta rota estão temporariamente indisponíveis. Tente novamente.",
      "Rates could not be verified. Please try again.": "Não foi possível verificar as tarifas. Tente novamente.",
      "Rates updated: {date}. Recording is included in call prices. INR uses the current exchange rate; unavailable prices are not zero. Final wallet charges depend on billed usage and taxes.": "Tarifas atualizadas: {date}. A gravação está incluída nos preços das chamadas. INR usa a taxa de câmbio atual; preços indisponíveis não são zero. As cobranças finais da carteira dependem do uso faturado e dos impostos.",
      "Received on your {country} number": "Recebidas no seu número de {country}",
      "Refresh rates": "Atualizar tarifas",
      "Retry": "Tentar novamente",
      "Starting rate ({currency})": "Tarifa inicial ({currency})",
      "The rate lookup timed out. Please try again.": "A consulta de tarifas excedeu o tempo limite. Tente novamente.",
      "Too many pricing requests. Please wait a minute and try again.": "Muitas consultas de preços. Aguarde um minuto e tente novamente.",
      "Unavailable": "Indisponível",
      "Usage": "Uso",
      "Voice Number country": "País do seu Voice Number",
      "minute": "minuto",
      "part": "segmento"
    },
    "tr": {
      "Call rate checker": "Arama tarifesi sorgulama",
      "Call within the same country": "Aynı ülke içinde ara",
      "Check calling rates": "Arama tarifelerini kontrol edin",
      "Check rates": "Tarifeleri kontrol et",
      "Checking rates for {from} → {to}…": "{from} → {to} tarifeleri kontrol ediliyor…",
      "Checking rates…": "Tarifeler kontrol ediliyor…",
      "Choose your Voice Number country and where you want to call. Shown rates are Eazybe starting prices, before tax.": "Voice Number ülkenizi ve aramak istediğiniz ülkeyi seçin. Gösterilen tarifeler vergiler hariç Eazybe başlangıç fiyatlarıdır.",
      "Countries are temporarily unavailable. Please retry.": "Ülkeler geçici olarak kullanılamıyor. Yeniden deneyin.",
      "Currency": "Para birimi",
      "Destination country": "Hedef ülke",
      "Incoming SMS": "Gelen SMS",
      "Incoming calls": "Gelen aramalar",
      "Incoming rates apply to your Voice Number country. Changing the outgoing destination does not change the incoming rate.": "Gelen arama tarifeleri Voice Number ülkenize göre belirlenir. Giden aramanın hedefini değiştirmek gelen arama tarifesini değiştirmez.",
      "Indian Voice Numbers can call India only.": "Hindistan Voice Number numaraları yalnızca Hindistan'ı arayabilir.",
      "Live rates are temporarily unavailable. Showing last known rates; refresh later.": "Canlı tarifeler geçici olarak kullanılamıyor. Bilinen son tarifeler gösteriliyor; daha sonra yenileyin.",
      "Loading countries…": "Ülkeler yükleniyor…",
      "Outgoing calls": "Giden aramalar",
      "Per received message part, where supported.": "Desteklenen yerlerde, alınan mesaj segmenti başına.",
      "Rates are temporarily unavailable for this route. Please try again.": "Bu güzergâh için tarifeler geçici olarak kullanılamıyor. Yeniden deneyin.",
      "Rates could not be verified. Please try again.": "Tarifeler doğrulanamadı. Yeniden deneyin.",
      "Rates updated: {date}. Recording is included in call prices. INR uses the current exchange rate; unavailable prices are not zero. Final wallet charges depend on billed usage and taxes.": "Tarifelerin güncellenme zamanı: {date}. Kayıt, arama fiyatlarına dahildir. INR için güncel döviz kuru kullanılır; mevcut olmayan fiyatlar sıfır değildir. Nihai cüzdan ücretleri, faturalandırılan kullanıma ve vergilere bağlıdır.",
      "Received on your {country} number": "{country} numaranıza gelen aramalar",
      "Refresh rates": "Tarifeleri yenile",
      "Retry": "Yeniden dene",
      "Starting rate ({currency})": "Başlangıç tarifesi ({currency})",
      "The rate lookup timed out. Please try again.": "Tarife sorgusu zaman aşımına uğradı. Yeniden deneyin.",
      "Too many pricing requests. Please wait a minute and try again.": "Çok fazla fiyat sorgusu yapıldı. Bir dakika bekleyip yeniden deneyin.",
      "Unavailable": "Mevcut değil",
      "Usage": "Kullanım",
      "Voice Number country": "Voice Number ülkesi",
      "minute": "dakika",
      "part": "segment"
    }
  }[language];
  const t = (text, values = {}) => (copy[text] || text).replace(/\{(\w+)\}/g, (_, key) => values[key] ?? `{${key}}`);

  const [countries, setCountries] = useState([]);
  const [from, setFrom] = useState('');
  const [to, setTo] = useState('');
  const [sameCountry, setSameCountry] = useState(true);
  const [currency, setCurrency] = useState('usd');
  const [status, setStatus] = useState('loading-countries');
  const [error, setError] = useState('');
  const [result, setResult] = useState(null);
  const [retry, setRetry] = useState(0);
  const active = useRef(null);
  const endpoint = apiUrl.replace(/\/$/, '');
  const destinations = useMemo(() => {
    // Destination ISO codes from the backend's libphonenumber-js metadata, not number-sale eligibility.
    const destinationCodes = 'AC AD AE AF AG AI AL AM AO AR AS AT AU AW AX AZ BA BB BD BE BF BG BH BI BJ BL BM BN BO BQ BR BS BT BW BY BZ CA CC CD CF CG CH CI CK CL CM CN CO CR CU CV CW CX CY CZ DE DJ DK DM DO DZ EC EE EG EH ER ES ET FI FJ FK FM FO FR GA GB GD GE GF GG GH GI GL GM GN GP GQ GR GT GU GW GY HK HN HR HT HU ID IE IL IM IN IO IQ IR IS IT JE JM JO JP KE KG KH KI KM KN KP KR KW KY KZ LA LB LC LI LK LR LS LT LU LV LY MA MC MD ME MF MG MH MK ML MM MN MO MP MQ MR MS MT MU MV MW MX MY MZ NA NC NE NF NG NI NL NO NP NR NU NZ OM PA PE PF PG PH PK PL PM PR PS PT PW PY QA RE RO RS RU RW SA SB SC SD SE SG SH SI SJ SK SL SM SN SO SR SS ST SV SX SY SZ TA TC TD TG TH TJ TK TL TM TN TO TR TT TV TW TZ UA UG US UY UZ VA VC VE VG VI VN VU WF WS XK YE YT ZA ZM ZW';
    const names = new Intl.DisplayNames([formatLocale], { type: 'region' });
    return destinationCodes.split(' ').map(code => ({ code, name: names.of(code) || code })).sort((a, b) => a.name.localeCompare(b.name, formatLocale));
  }, [language]);
  const reset = () => {
    active.current?.abort();
    active.current = null;
    setResult(null);
    setError('');
    setStatus('idle');
  };
  useEffect(() => {
    active.current?.abort();
    active.current = null;
    setResult(null);
    const controller = new AbortController();
    let disposed = false;
    const timeout = setTimeout(() => controller.abort(), 20000);
    setStatus('loading-countries');
    setError('');
    setCountries([]);
    fetch(`${endpoint}/countries`, { signal: controller.signal, credentials: 'omit' })
      .then(response => { if (!response.ok) throw new Error(); return response.json(); })
      .then(data => {
        if (disposed) return;
        if (!Array.isArray(data.countries) || !data.countries.length || data.countries.some(item => !/^[A-Z]{2}$/.test(item.code) || typeof item.name !== 'string')) throw new Error();
        const names = new Intl.DisplayNames([formatLocale], { type: 'region' });
        setCountries(data.countries.map(item => ({ ...item, searchName: item.name, name: names.of(item.code) || item.name })).sort((a, b) => a.name.localeCompare(b.name, formatLocale)));
        const initial = data.countries.some(item => item.code === 'US') ? 'US' : data.countries[0].code;
        setFrom(initial);
        setTo(initial);
        setSameCountry(true);
        setStatus('idle');
      })
      .catch(() => { if (!disposed) { setStatus('countries-error'); setError(t("Countries are temporarily unavailable. Please retry.")); } })
      .finally(() => clearTimeout(timeout));
    return () => { disposed = true; clearTimeout(timeout); controller.abort(); active.current?.abort(); active.current = null; };
  }, [endpoint, retry, language]);
  const destination = sameCountry || from === 'IN' ? from : to;
  const name = code => destinations.find(item => item.code === code)?.name || code;
  const search = async event => {
    event.preventDefault();
    active.current?.abort();
    const controller = new AbortController();
    active.current = controller;
    const timeout = setTimeout(() => controller.abort(), 20000);
    setStatus('loading');
    setResult(null);
    setError('');
    try {
      const query = new URLSearchParams({ from_country: from, to_country: destination });
      const response = await fetch(`${endpoint}/usage?${query}`, { signal: controller.signal, credentials: 'omit' });
      if (response.status === 429) throw new Error(t("Too many pricing requests. Please wait a minute and try again."));
      if (!response.ok) throw new Error(t("Rates are temporarily unavailable for this route. Please try again."));
      const data = await response.json();
      const keys = ['outgoing_call_per_minute', 'incoming_call_per_minute', 'recording_per_minute', 'sms_incoming_per_part'];
      if (data.from_country !== from || data.to_country !== destination || !Number.isFinite(Date.parse(data.updated_at)) || typeof data.stale !== 'boolean' || keys.some(key => !data[key] || ['usd', 'inr'].some(unit => data[key][unit] !== null && (!Number.isFinite(data[key][unit]) || data[key][unit] < 0)))) throw new Error(t("Rates could not be verified. Please try again."));
      if (active.current !== controller) return;
      setResult(data);
      setStatus('success');
    } catch (failure) {
      if (active.current !== controller) return;
      setError(controller.signal.aborted ? t("The rate lookup timed out. Please try again.") : (Object.values(copy).includes(failure.message) ? failure.message : t("Rates are temporarily unavailable for this route. Please try again.")));
      setStatus('error');
    } finally { clearTimeout(timeout); }
  };
  const rows = [
    ['outgoing_call_per_minute', t("Outgoing calls"), `${name(from)} → ${name(destination)}`, t("minute")],
    ['incoming_call_per_minute', t("Incoming calls"), t("Received on your {country} number", { country: name(from) }), t("minute")],
    ['sms_incoming_per_part', t("Incoming SMS"), t("Per received message part, where supported."), t("part")],
  ];
  const price = amount => amount === null ? t("Unavailable") : new Intl.NumberFormat(formatLocale, { style: 'currency', currency: currency.toUpperCase(), minimumFractionDigits: 2, maximumFractionDigits: 6 }).format(amount);
  return <section aria-label={t("Call rate checker")} className="not-prose my-6 rounded-2xl border border-zinc-200 bg-white text-zinc-900 dark:border-zinc-700 dark:bg-zinc-900 dark:text-white">
    <div className="rounded-t-2xl border-b border-zinc-200 bg-green-50 p-5 dark:border-zinc-700 dark:bg-green-950/30">
      <h3 className="m-0 text-lg font-semibold">{t("Check calling rates")}</h3>
      <p className="mb-0 mt-2 text-sm">{t("Choose your Voice Number country and where you want to call. Shown rates are Eazybe starting prices, before tax.")}</p>
    </div>
    <div className="space-y-5 p-5">
      <form onSubmit={search} className="space-y-4">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <VoiceUsageCountrySelect locale={language} label={t("Voice Number country")} value={from} countries={countries} disabled={!countries.length} onChange={value => { reset(); setFrom(value); if (sameCountry || value === 'IN') setTo(value); if (value === 'IN') setSameCountry(true); }} />
          <VoiceUsageCountrySelect locale={language} label={t("Destination country")} value={destination} countries={destinations} disabled={!countries.length || from === 'IN'} onChange={value => { reset(); setTo(value); setSameCountry(value === from); }} />
        </div>
        <label className="flex items-center gap-2 text-sm"><input type="checkbox" checked={sameCountry} disabled={!countries.length || from === 'IN'} onChange={event => { reset(); setSameCountry(event.target.checked); if (event.target.checked) setTo(from); }} />{t("Call within the same country")}</label>
        {from === 'IN' && <p className="text-sm text-zinc-500">{t("Indian Voice Numbers can call India only.")}</p>}
        <p className="text-sm text-zinc-500">{t("Incoming rates apply to your Voice Number country. Changing the outgoing destination does not change the incoming rate.")}</p>
        <div className="flex flex-wrap items-end gap-3">
          <button type="submit" disabled={!countries.length || !destination || status === 'loading'} className="rounded-lg bg-green-700 px-4 py-2.5 text-sm font-semibold text-white hover:bg-green-800 disabled:opacity-50">{status === 'loading' ? t("Checking rates…") : result ? t("Refresh rates") : t("Check rates")}</button>
          <VoiceUsageCountrySelect locale={language} label={t("Currency")} value={currency} countries={[{ code: 'usd', name: 'USD ($)' }, { code: 'inr', name: 'INR (₹)' }]} onChange={setCurrency} searchable={false} compact />
        </div>
      </form>
      <div role="status" aria-live="polite">
        {status === 'loading-countries' && <p className="text-sm">{t("Loading countries…")}</p>}
        {status === 'loading' && <p className="text-sm">{t("Checking rates for {from} → {to}…", { from: name(from), to: name(destination) })}</p>}
        {error && <p className="rounded-lg bg-amber-50 p-4 text-sm text-amber-900 dark:bg-amber-950 dark:text-amber-100">{error}{status === 'countries-error' && <button type="button" onClick={() => setRetry(value => value + 1)} className="ml-2 underline">{t("Retry")}</button>}</p>}
      </div>
      {result && <div className="space-y-3">
        {result.stale && <p role="status" className="rounded-lg bg-amber-50 p-3 text-sm text-amber-900 dark:bg-amber-950 dark:text-amber-100">{t("Live rates are temporarily unavailable. Showing last known rates; refresh later.")}</p>}
        <div className="overflow-x-auto rounded-xl border border-zinc-200 dark:border-zinc-700"><table className="w-full text-left text-sm">
          <thead className="bg-zinc-50 dark:bg-zinc-800"><tr><th scope="col" className="px-4 py-3">{t("Usage")}</th><th scope="col" className="px-4 py-3 text-right">{t("Starting rate ({currency})", { currency: currency.toUpperCase() })}</th></tr></thead>
          <tbody>{rows.map(([key, label, description, unit]) => <tr key={key} className="border-t border-zinc-200 dark:border-zinc-700"><th scope="row" className="px-4 py-4 font-medium">{label}<span className="mt-1 block text-xs font-normal text-zinc-500 dark:text-zinc-400">{description}</span></th><td className="px-4 py-4 text-right"><span className="font-semibold">{price(result[key][currency])}</span>{result[key][currency] !== null && <span className="block text-xs text-zinc-500">/ {unit}</span>}</td></tr>)}</tbody>
        </table></div>
        <p className="text-xs text-zinc-500">{t("Rates updated: {date}. Recording is included in call prices. INR uses the current exchange rate; unavailable prices are not zero. Final wallet charges depend on billed usage and taxes.", { date: new Date(result.updated_at).toLocaleString(formatLocale) })}</p>
      </div>}
    </div>
  </section>;
};
