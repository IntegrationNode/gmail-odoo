# Textos de la portada aprobada (spec 121, «Portada elegida») en los 8 idiomas de la web (spec 123, decisión de
# Laciel del 11-dic: la portada va con los textos del diseño). es y de son los de la galería del paquete; los demás,
# traducidos de ellos. Se ejecuta una vez: añade `portada` y `nav.install` a locales/<idioma>.json.
# Uso: python3 herramientas/textos-portada.py
import json, os

RAIZ = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
NB = ' '

def precios(pre):
    """Importes con la posición de la moneda del idioma: «$19» o «19 $»."""
    if pre:
        return dict(free='$0', plus='$19', anual='$182,40')
    return dict(free=f'0{NB}$', plus=f'19{NB}$', anual=f'182,40{NB}$')

T = {}

T['es'] = dict(
    hero=dict(title='Tu Odoo, junto a cada correo.', subtitle='Integración de Odoo para Gmail. Se conecta en 30 segundos con la URL de tu Odoo: sin clave API, sin código.', how='Ver cómo funciona',
              compat=['Odoo 14 a 20 · Community y Enterprise', 'Odoo.sh, servidor propio u Odoo Online, en cualquier plan'], price=['Plan gratuito · Plus, {price} al mes', 'Para Chrome en ordenador'],
              featured='Destacada en Chrome Web Store', imgAlt='Gmail con el panel de Odoo a la derecha del correo: contacto, oportunidades y tareas'),
    features=dict(title='Lo que sabe Odoo, sin salir del correo.',
                  who=dict(title='Sabes con quién hablas.', body='Al abrir un correo, el panel muestra el contacto y su empresa en Odoo. Lo registras en Odoo con un clic, con adjuntos e historial.', alt='Contacto de Odoo en el panel con el botón Registrar correo'),
                  opps=dict(title='Sus oportunidades, con importe y etapa.', body='Ves lo que tienes abierto con ese contacto y creas una oportunidad nueva sin ir a Odoo.', alt='Oportunidades del contacto en el panel'),
                  tasks=dict(title='Tareas y tickets, sin buscarlos.', body='Proyectos y soporte del mismo contacto, en el mismo panel. Con Plus, buscas en todos y ves cada registro.', alt='Tareas del contacto en el panel')),
    steps=dict(title='En marcha en dos minutos.', items=[['Instala', 'Añade la extensión desde Chrome Web Store, en Chrome para ordenador.'], ['Conecta', 'Abre Gmail y escribe la URL de tu Odoo, o pulsa «Autodetectar Odoo». Si ya tienes la sesión iniciada en Odoo, no hace falta nada más.'], ['Trabaja', 'Abre un correo: el panel muestra al contacto y todo lo que tiene en Odoo.']],
               alt='El formulario de conexión de la extensión: solo pide la URL de tu Odoo'),
    privacy=dict(title='Tus correos y tu Odoo no pasan por nosotros.', body='La extensión habla directamente con tu Odoo, con tu propio usuario: ves y cambias solo lo que Odoo ya te deja.', link='Cómo tratamos tus datos'),
    reviews=dict(title='Lo dicen quienes la usan.', stats='{users} usuarios en {countries} países.', stars='5 de 5 estrellas'),
    pricing=dict(title='Empieza gratis. Pasa a Plus cuando lo necesites.', per='/mes', perAnual='/año',
                 free=dict(name='Gratis', note='Sin tarjeta y sin límite de tiempo.', items=['Ver contactos e info de empresa', 'Crear oportunidades, tareas y tickets', 'Registrar correos en Odoo', 'Ver 5 registros por sección']),
                 plus=dict(name='Plus', note='O {anual} al año, un 20 % menos.', taxes='Impuestos no incluidos.', cta='Probar Plus 14 días',
                           items=['Todo lo del plan Gratis', 'Búsqueda en tiempo real en oportunidades, tareas y tickets', 'Todos los registros de cada sección, por páginas', 'Soporte multiempresa', 'Avisos de Odoo organizados en Gmail'],
                           trial='Activas la prueba desde el panel en Gmail. Pide tarjeta: si cancelas antes de los 14 días, no se cobra nada.'),
                 compare='Ver la comparación completa', teams='Ver los planes para equipos'),
    faq=dict(title='Preguntas frecuentes', items=[
        ['¿Funciona con Odoo Online?', 'Sí, en cualquier plan de Odoo Online, y también con Odoo.sh y con servidores propios, de la versión 14 a la 20, Community y Enterprise.'],
        ['¿En qué se diferencia del plugin oficial de Odoo?', 'El plugin oficial es un complemento de Google Workspace. Hasta Odoo 19.1, en un Odoo propio exige cambiar su código; desde 19.2 acepta cualquier dominio si tu Odoo es accesible desde internet. La extensión trabaja desde tu navegador, también con un Odoo de tu red interna, y añade presupuestos, pedidos e información financiera al panel.'],
        ['¿Necesito una clave API?', 'No. Basta la URL de tu Odoo y tu sesión. La clave API solo hace falta para el registro automático de Plus, que está en beta privada.'],
        ['¿Por qué Chrome avisa de que puede leer mis datos?', 'Para mostrar el panel en Gmail y hablar con tu Odoo, la extensión necesita acceso a Gmail y a odoo.com, y Chrome lo avisa siempre que una extensión pide ese acceso. Si tu Odoo tiene dominio propio, al conectar te pide acceso solo a ese dominio.'],
        ['¿Sirve para todo el equipo?', 'Sí. Cada persona instala la extensión. Con el plan Team, desde 3 personas, pagáis Plus con una sola factura, y el precio por persona baja un 20 % desde 5 y un 28 % desde 10.'],
        ['¿Puedo cancelar Plus cuando quiera?', 'Sí. Sigues con Plus hasta el final del periodo pagado y después vuelves al plan gratuito.'],
        ['¿Y si uso Outlook?', 'Estamos evaluando una versión para Outlook. Apúntate a la lista de espera y te avisamos.']]),
    close=dict(title='Tu Odoo, junto a cada correo.', pricing='Ver los precios', line=['Plan gratuito', 'Para Chrome en ordenador']),
    install='Instalar gratis', moneda=True)

T['de'] = dict(
    hero=dict(title='Ihr Odoo, neben jeder E-Mail.', subtitle='Odoo-Integration für Gmail. In 30 Sekunden mit der URL Ihres Odoo verbunden: ohne API-Schlüssel, ohne Code.', how='So funktioniert es',
              compat=['Odoo 14 bis 20 · Community und Enterprise', 'Odoo.sh, eigener Server oder Odoo Online, in jedem Tarif'], price=['Kostenloser Tarif · Plus, {price} pro Monat', 'Für Chrome auf dem Computer'],
              featured='Im Chrome Web Store empfohlen', imgAlt='Gmail mit dem Odoo-Panel rechts neben der E-Mail: Kontakt, Verkaufschancen und Aufgaben'),
    features=dict(title='Was Odoo weiß, ohne das Postfach zu verlassen.',
                  who=dict(title='Sie wissen, mit wem Sie sprechen.', body='Beim Öffnen einer E-Mail zeigt das Panel den Kontakt und sein Unternehmen in Odoo. Mit einem Klick speichern Sie sie in Odoo, mit Anhängen und Verlauf.', alt='Odoo-Kontakt im Panel mit der Schaltfläche E-Mail speichern'),
                  opps=dict(title='Seine Verkaufschancen, mit Betrag und Phase.', body='Sie sehen, was mit diesem Kontakt offen ist, und legen eine neue Verkaufschance an, ohne Odoo zu öffnen.', alt='Verkaufschancen des Kontakts im Panel'),
                  tasks=dict(title='Aufgaben und Tickets, ohne sie zu suchen.', body='Projekte und Support desselben Kontakts im selben Panel. Mit Plus durchsuchen Sie alle und sehen jeden Datensatz.', alt='Aufgaben des Kontakts im Panel')),
    steps=dict(title='In zwei Minuten startklar.', items=[['Installieren', 'Fügen Sie die Erweiterung aus dem Chrome Web Store hinzu, in Chrome auf dem Computer.'], ['Verbinden', 'Öffnen Sie Gmail und geben Sie die URL Ihres Odoo ein, oder klicken Sie auf „Odoo automatisch erkennen“. Wenn Sie in Odoo bereits angemeldet sind, ist nichts weiter nötig.'], ['Arbeiten', 'Öffnen Sie eine E-Mail: Das Panel zeigt den Kontakt und alles, was er in Odoo hat.']],
               alt='Das Verbindungsformular der Erweiterung: Es fragt nur nach der URL Ihres Odoo'),
    privacy=dict(title='Ihre E-Mails und Ihr Odoo laufen nicht über uns.', body='Die Erweiterung spricht direkt mit Ihrem Odoo, mit Ihrem eigenen Benutzer: Sie sehen und ändern nur, was Odoo Ihnen ohnehin erlaubt.', link='Wie wir mit Ihren Daten umgehen'),
    reviews=dict(title='Das sagen die, die sie nutzen.', stats='{users} Nutzer in {countries} Ländern.', stars='5 von 5 Sternen'),
    pricing=dict(title='Kostenlos starten. Zu Plus wechseln, wenn Sie es brauchen.', per='/Monat', perAnual='/Jahr',
                 free=dict(name='Kostenlos', note='Ohne Karte und ohne Zeitlimit.', items=['Kontakte und Firmeninfos ansehen', 'Verkaufschancen, Aufgaben und Tickets anlegen', 'E-Mails in Odoo speichern', '5 Datensätze pro Bereich ansehen']),
                 plus=dict(name='Plus', note='Oder {anual} pro Jahr, 20 % günstiger.', taxes='Zzgl. Steuern.', cta='Plus 14 Tage testen',
                           items=['Alles aus dem kostenlosen Tarif', 'Echtzeitsuche in Verkaufschancen, Aufgaben und Tickets', 'Alle Datensätze jedes Bereichs, seitenweise', 'Unterstützung für mehrere Unternehmen', 'Odoo-Benachrichtigungen geordnet in Gmail'],
                           trial='Sie starten den Test im Panel in Gmail. Eine Karte ist nötig: Wenn Sie vor Ablauf der 14 Tage kündigen, wird nichts berechnet.'),
                 compare='Vollständigen Vergleich ansehen', teams='Tarife für Teams ansehen'),
    faq=dict(title='Häufige Fragen', items=[
        ['Funktioniert es mit Odoo Online?', 'Ja, mit jedem Tarif von Odoo Online, und auch mit Odoo.sh und eigenen Servern, von Version 14 bis 20, Community und Enterprise.'],
        ['Worin unterscheidet es sich vom offiziellen Odoo-Plugin?', 'Das offizielle Plugin ist ein Google-Workspace-Add-on. Bis Odoo 19.1 muss bei einem eigenen Odoo sein Code geändert werden; ab 19.2 akzeptiert es jede Domain, wenn Ihr Odoo aus dem Internet erreichbar ist. Die Erweiterung arbeitet in Ihrem Browser, auch mit einem Odoo in Ihrem internen Netz, und ergänzt das Panel um Angebote, Aufträge und Finanzinformationen.'],
        ['Brauche ich einen API-Schlüssel?', 'Nein. Die URL Ihres Odoo und Ihre Sitzung genügen. Der API-Schlüssel wird nur für die automatische Speicherung von Plus benötigt, die sich in der privaten Beta befindet.'],
        ['Warum warnt Chrome, dass sie meine Daten lesen kann?', 'Um das Panel in Gmail anzuzeigen und mit Ihrem Odoo zu sprechen, braucht die Erweiterung Zugriff auf Gmail und odoo.com, und Chrome warnt immer, wenn eine Erweiterung diesen Zugriff anfordert. Hat Ihr Odoo eine eigene Domain, fragt sie beim Verbinden nur nach dieser Domain.'],
        ['Eignet sie sich für das ganze Team?', 'Ja. Jede Person installiert die Erweiterung. Mit dem Team-Tarif ab 3 Personen zahlen Sie Plus mit einer einzigen Rechnung, und der Preis pro Person sinkt ab 5 um 20 % und ab 10 um 28 %.'],
        ['Kann ich Plus jederzeit kündigen?', 'Ja. Sie behalten Plus bis zum Ende des bezahlten Zeitraums und kehren dann zum kostenlosen Tarif zurück.'],
        ['Und wenn ich Outlook nutze?', 'Wir prüfen eine Version für Outlook. Tragen Sie sich in die Warteliste ein, wir benachrichtigen Sie.']]),
    close=dict(title='Ihr Odoo, neben jeder E-Mail.', pricing='Preise ansehen', line=['Kostenloser Tarif', 'Für Chrome auf dem Computer']),
    install='Kostenlos installieren', moneda=False)

T['en'] = dict(
    hero=dict(title='Your Odoo, next to every email.', subtitle='Odoo integration for Gmail. Connects in 30 seconds with your Odoo URL: no API key, no code.', how='See how it works',
              compat=['Odoo 14 to 20 · Community and Enterprise', 'Odoo.sh, self-hosted or Odoo Online, on any plan'], price=['Free plan · Plus, {price} a month', 'For Chrome on desktop'],
              featured='Featured on the Chrome Web Store', imgAlt='Gmail with the Odoo panel to the right of the email: contact, opportunities and tasks'),
    features=dict(title='What Odoo knows, without leaving your inbox.',
                  who=dict(title='You know who you are talking to.', body='When you open an email, the panel shows the contact and their company in Odoo. You log it to Odoo in one click, with attachments and history.', alt='Odoo contact in the panel with the Log email button'),
                  opps=dict(title='Their opportunities, with amount and stage.', body='You see what is open with that contact and create a new opportunity without going to Odoo.', alt="The contact's opportunities in the panel"),
                  tasks=dict(title='Tasks and tickets, without looking for them.', body='Projects and support for the same contact, in the same panel. With Plus, you search them all and see every record.', alt="The contact's tasks in the panel")),
    steps=dict(title='Up and running in two minutes.', items=[['Install', 'Add the extension from the Chrome Web Store, in Chrome on desktop.'], ['Connect', 'Open Gmail and type your Odoo URL, or click “Auto-detect Odoo”. If you are already signed in to Odoo, nothing else is needed.'], ['Work', 'Open an email: the panel shows the contact and everything they have in Odoo.']],
               alt="The extension's connection form: it only asks for your Odoo URL"),
    privacy=dict(title="Your emails and your Odoo don't go through us.", body='The extension talks directly to your Odoo, with your own user: you see and change only what Odoo already lets you.', link='How we handle your data'),
    reviews=dict(title='In the words of the people who use it.', stats='{users} users in {countries} countries.', stars='5 out of 5 stars'),
    pricing=dict(title='Start free. Move to Plus when you need it.', per='/month', perAnual='/year',
                 free=dict(name='Free', note='No card and no time limit.', items=['View contacts and company info', 'Create opportunities, tasks and tickets', 'Log emails to Odoo', 'View 5 records per section']),
                 plus=dict(name='Plus', note='Or {anual} a year, 20% less.', taxes='Taxes not included.', cta='Try Plus for 14 days',
                           items=['Everything in Free', 'Real-time search across opportunities, tasks and tickets', 'Every record in each section, page by page', 'Multi-company support', 'Odoo notifications organized in Gmail'],
                           trial="You start the trial from the panel in Gmail. A card is required: if you cancel before the 14 days are up, you aren't charged."),
                 compare='See the full comparison', teams='See the plans for teams'),
    faq=dict(title='Frequently asked questions', items=[
        ['Does it work with Odoo Online?', 'Yes, on any Odoo Online plan, and also with Odoo.sh and self-hosted servers, from version 14 to 20, Community and Enterprise.'],
        ["How is it different from Odoo's official plugin?", 'The official plugin is a Google Workspace add-on. Up to Odoo 19.1, on a self-hosted Odoo it requires changing its code; from 19.2 it accepts any domain if your Odoo is reachable from the internet. The extension works from your browser, also with an Odoo on your internal network, and adds quotations, orders and financial information to the panel.'],
        ['Do I need an API key?', 'No. Your Odoo URL and your session are enough. The API key is only needed for Plus automatic logging, which is in private beta.'],
        ['Why does Chrome warn that it can read my data?', 'To show the panel in Gmail and talk to your Odoo, the extension needs access to Gmail and to odoo.com, and Chrome always warns when an extension asks for that access. If your Odoo has its own domain, it asks for access to that domain only when you connect.'],
        ['Does it work for the whole team?', 'Yes. Each person installs the extension. With the Team plan, from 3 people, you pay for Plus with a single invoice, and the price per person drops 20% from 5 and 28% from 10.'],
        ['Can I cancel Plus at any time?', 'Yes. You keep Plus until the end of the paid period and then go back to the free plan.'],
        ['What if I use Outlook?', "We're looking into an Outlook version. Join the waitlist and we'll let you know."]]),
    close=dict(title='Your Odoo, next to every email.', pricing='See prices', line=['Free plan', 'For Chrome on desktop']),
    install='Install free', moneda=True)

T['fr'] = dict(
    hero=dict(title='Votre Odoo, à côté de chaque e-mail.', subtitle="Intégration d'Odoo pour Gmail. Se connecte en 30 secondes avec l'URL de votre Odoo : sans clé API, sans code.", how='Voir comment ça marche',
              compat=['Odoo 14 à 20 · Community et Enterprise', "Odoo.sh, serveur propre ou Odoo Online, quelle que soit l'offre"], price=['Offre gratuite · Plus, {price} par mois', 'Pour Chrome sur ordinateur'],
              featured='Mise en avant sur le Chrome Web Store', imgAlt="Gmail avec le panneau Odoo à droite de l'e-mail : contact, opportunités et tâches"),
    features=dict(title="Ce que sait Odoo, sans quitter votre messagerie.",
                  who=dict(title='Vous savez à qui vous parlez.', body="À l'ouverture d'un e-mail, le panneau affiche le contact et son entreprise dans Odoo. Vous l'enregistrez dans Odoo en un clic, avec pièces jointes et historique.", alt="Contact Odoo dans le panneau avec le bouton Enregistrer l'e-mail"),
                  opps=dict(title='Ses opportunités, avec montant et étape.', body='Vous voyez ce qui est en cours avec ce contact et créez une opportunité sans aller dans Odoo.', alt='Opportunités du contact dans le panneau'),
                  tasks=dict(title='Tâches et tickets, sans les chercher.', body='Projets et support du même contact, dans le même panneau. Avec Plus, vous cherchez dans tous et voyez chaque enregistrement.', alt='Tâches du contact dans le panneau')),
    steps=dict(title='Opérationnel en deux minutes.', items=[['Installez', "Ajoutez l'extension depuis le Chrome Web Store, dans Chrome sur ordinateur."], ['Connectez', "Ouvrez Gmail et saisissez l'URL de votre Odoo, ou cliquez sur « Détecter Odoo automatiquement ». Si vous êtes déjà connecté à Odoo, rien d'autre n'est nécessaire."], ['Travaillez', 'Ouvrez un e-mail : le panneau affiche le contact et tout ce qu’il a dans Odoo.']],
               alt="Le formulaire de connexion de l'extension : il ne demande que l'URL de votre Odoo"),
    privacy=dict(title='Vos e-mails et votre Odoo ne passent pas par nous.', body="L'extension parle directement à votre Odoo, avec votre propre utilisateur : vous voyez et modifiez seulement ce qu'Odoo vous permet déjà.", link='Comment nous traitons vos données'),
    reviews=dict(title="Ceux qui l'utilisent en parlent.", stats='{users} utilisateurs dans {countries} pays.', stars='5 étoiles sur 5'),
    pricing=dict(title="Commencez gratuitement. Passez à Plus quand vous en avez besoin.", per='/mois', perAnual='/an',
                 free=dict(name='Gratuit', note='Sans carte et sans limite de temps.', items=['Voir les contacts et les infos entreprise', 'Créer des opportunités, tâches et tickets', 'Enregistrer des e-mails dans Odoo', 'Voir 5 enregistrements par section']),
                 plus=dict(name='Plus', note='Ou {anual} par an, 20 % de moins.', taxes='Taxes non comprises.', cta='Essayer Plus 14 jours',
                           items=["Tout ce qu'inclut l'offre gratuite", 'Recherche en temps réel dans les opportunités, tâches et tickets', 'Tous les enregistrements de chaque section, page par page', 'Prise en charge multi-société', 'Notifications Odoo organisées dans Gmail'],
                           trial="Vous lancez l'essai depuis le panneau dans Gmail. Une carte est demandée : si vous annulez avant les 14 jours, rien n'est facturé."),
                 compare='Voir la comparaison complète', teams='Voir les offres pour les équipes'),
    faq=dict(title='Questions fréquentes', items=[
        ['Fonctionne-t-elle avec Odoo Online ?', "Oui, avec toutes les offres d'Odoo Online, ainsi qu'avec Odoo.sh et les serveurs propres, de la version 14 à la 20, Community et Enterprise."],
        ["En quoi diffère-t-elle du plugin officiel d'Odoo ?", "Le plugin officiel est un module complémentaire de Google Workspace. Jusqu'à Odoo 19.1, sur un Odoo propre, il faut modifier son code ; depuis la 19.2, il accepte n'importe quel domaine si votre Odoo est accessible depuis internet. L'extension fonctionne depuis votre navigateur, y compris avec un Odoo de votre réseau interne, et ajoute devis, commandes et informations financières au panneau."],
        ["Ai-je besoin d'une clé API ?", "Non. L'URL de votre Odoo et votre session suffisent. La clé API n'est nécessaire que pour l'enregistrement automatique de Plus, en bêta privée."],
        ['Pourquoi Chrome prévient-il qu’elle peut lire mes données ?', "Pour afficher le panneau dans Gmail et parler à votre Odoo, l'extension a besoin d'accéder à Gmail et à odoo.com, et Chrome le signale chaque fois qu'une extension demande cet accès. Si votre Odoo a son propre domaine, elle ne demande l'accès qu'à ce domaine lors de la connexion."],
        ["Convient-elle à toute l'équipe ?", "Oui. Chaque personne installe l'extension. Avec l'offre Team, dès 3 personnes, vous payez Plus avec une seule facture, et le prix par personne baisse de 20 % dès 5 et de 28 % dès 10."],
        ['Puis-je annuler Plus quand je veux ?', "Oui. Vous gardez Plus jusqu'à la fin de la période payée, puis vous revenez à l'offre gratuite."],
        ['Et si j’utilise Outlook ?', "Nous étudions une version pour Outlook. Inscrivez-vous sur la liste d'attente et nous vous préviendrons."]]),
    close=dict(title='Votre Odoo, à côté de chaque e-mail.', pricing='Voir les prix', line=['Offre gratuite', 'Pour Chrome sur ordinateur']),
    install='Installer gratuitement', moneda=False)

T['it'] = dict(
    hero=dict(title='Il tuo Odoo, accanto a ogni email.', subtitle="Integrazione di Odoo per Gmail. Si collega in 30 secondi con l'URL del tuo Odoo: senza chiave API, senza codice.", how='Guarda come funziona',
              compat=['Odoo da 14 a 20 · Community ed Enterprise', 'Odoo.sh, server proprio o Odoo Online, con qualsiasi piano'], price=['Piano gratuito · Plus, {price} al mese', 'Per Chrome su computer'],
              featured='In evidenza sul Chrome Web Store', imgAlt="Gmail con il pannello di Odoo a destra dell'email: contatto, opportunità e attività"),
    features=dict(title='Quello che sa Odoo, senza uscire dalla posta.',
                  who=dict(title='Sai con chi stai parlando.', body="Quando apri un'email, il pannello mostra il contatto e la sua azienda in Odoo. La registri in Odoo con un clic, con allegati e cronologia.", alt="Contatto di Odoo nel pannello con il pulsante Registra email"),
                  opps=dict(title='Le sue opportunità, con importo e fase.', body="Vedi cosa hai aperto con quel contatto e crei una nuova opportunità senza andare in Odoo.", alt='Opportunità del contatto nel pannello'),
                  tasks=dict(title='Attività e ticket, senza cercarli.', body='Progetti e assistenza dello stesso contatto, nello stesso pannello. Con Plus cerchi in tutti e vedi ogni record.', alt='Attività del contatto nel pannello')),
    steps=dict(title='Operativo in due minuti.', items=[['Installa', "Aggiungi l'estensione dal Chrome Web Store, in Chrome su computer."], ['Collega', "Apri Gmail e scrivi l'URL del tuo Odoo, oppure premi «Rileva Odoo automaticamente». Se hai già effettuato l'accesso a Odoo, non serve altro."], ['Lavora', "Apri un'email: il pannello mostra il contatto e tutto quello che ha in Odoo."]],
               alt="Il modulo di connessione dell'estensione: chiede solo l'URL del tuo Odoo"),
    privacy=dict(title='Le tue email e il tuo Odoo non passano da noi.', body="L'estensione parla direttamente con il tuo Odoo, con il tuo utente: vedi e modifichi solo ciò che Odoo ti consente già.", link='Come trattiamo i tuoi dati'),
    reviews=dict(title='Lo dicono quelli che la usano.', stats='{users} utenti in {countries} paesi.', stars='5 stelle su 5'),
    pricing=dict(title='Inizia gratis. Passa a Plus quando ti serve.', per='/mese', perAnual='/anno',
                 free=dict(name='Gratis', note='Senza carta e senza limiti di tempo.', items=['Vedi contatti e info aziendali', 'Crea opportunità, attività e ticket', 'Registra email in Odoo', 'Vedi 5 record per sezione']),
                 plus=dict(name='Plus', note="Oppure {anual} all'anno, il 20% in meno.", taxes='Imposte escluse.', cta='Prova Plus per 14 giorni',
                           items=['Tutto il piano Gratis', 'Ricerca in tempo reale in opportunità, attività e ticket', 'Tutti i record di ogni sezione, pagina per pagina', 'Supporto multiazienda', 'Notifiche di Odoo organizzate in Gmail'],
                           trial="Attivi la prova dal pannello in Gmail. Serve una carta: se annulli prima dei 14 giorni, non paghi nulla."),
                 compare='Vedi il confronto completo', teams='Vedi i piani per i team'),
    faq=dict(title='Domande frequenti', items=[
        ['Funziona con Odoo Online?', 'Sì, con qualsiasi piano di Odoo Online, e anche con Odoo.sh e con server propri, dalla versione 14 alla 20, Community ed Enterprise.'],
        ["In cosa si differenzia dal plugin ufficiale di Odoo?", "Il plugin ufficiale è un componente aggiuntivo di Google Workspace. Fino a Odoo 19.1, su un Odoo proprio richiede di modificarne il codice; dalla 19.2 accetta qualsiasi dominio se il tuo Odoo è raggiungibile da internet. L'estensione lavora dal tuo browser, anche con un Odoo della tua rete interna, e aggiunge al pannello preventivi, ordini e informazioni finanziarie."],
        ['Mi serve una chiave API?', "No. Bastano l'URL del tuo Odoo e la tua sessione. La chiave API serve solo per la registrazione automatica di Plus, in beta privata."],
        ['Perché Chrome avvisa che può leggere i miei dati?', "Per mostrare il pannello in Gmail e parlare con il tuo Odoo, l'estensione ha bisogno di accedere a Gmail e a odoo.com, e Chrome lo segnala ogni volta che un'estensione chiede quell'accesso. Se il tuo Odoo ha un dominio proprio, al collegamento chiede l'accesso solo a quel dominio."],
        ['Va bene per tutto il team?', "Sì. Ogni persona installa l'estensione. Con il piano Team, da 3 persone, pagate Plus con un'unica fattura, e il prezzo per persona scende del 20% da 5 e del 28% da 10."],
        ['Posso annullare Plus quando voglio?', 'Sì. Mantieni Plus fino alla fine del periodo pagato e poi torni al piano gratuito.'],
        ['E se uso Outlook?', "Stiamo valutando una versione per Outlook. Iscriviti alla lista d'attesa e ti avviseremo."]]),
    close=dict(title='Il tuo Odoo, accanto a ogni email.', pricing='Vedi i prezzi', line=['Piano gratuito', 'Per Chrome su computer']),
    install='Installa gratis', moneda=False)

T['pt'] = dict(
    hero=dict(title='Seu Odoo, ao lado de cada e-mail.', subtitle='Integração do Odoo para o Gmail. Conecta em 30 segundos com a URL do seu Odoo: sem chave de API, sem código.', how='Ver como funciona',
              compat=['Odoo 14 a 20 · Community e Enterprise', 'Odoo.sh, servidor próprio ou Odoo Online, em qualquer plano'], price=['Plano gratuito · Plus, {price} por mês', 'Para o Chrome no computador'],
              featured='Em destaque na Chrome Web Store', imgAlt='Gmail com o painel do Odoo à direita do e-mail: contato, oportunidades e tarefas'),
    features=dict(title='O que o Odoo sabe, sem sair do e-mail.',
                  who=dict(title='Você sabe com quem está falando.', body='Ao abrir um e-mail, o painel mostra o contato e a empresa dele no Odoo. Você registra no Odoo com um clique, com anexos e histórico.', alt='Contato do Odoo no painel com o botão Registrar e-mail'),
                  opps=dict(title='As oportunidades dele, com valor e etapa.', body='Você vê o que está em aberto com esse contato e cria uma oportunidade nova sem ir ao Odoo.', alt='Oportunidades do contato no painel'),
                  tasks=dict(title='Tarefas e tickets, sem procurar.', body='Projetos e suporte do mesmo contato, no mesmo painel. Com o Plus, você pesquisa em todos e vê cada registro.', alt='Tarefas do contato no painel')),
    steps=dict(title='Funcionando em dois minutos.', items=[['Instale', 'Adicione a extensão pela Chrome Web Store, no Chrome para computador.'], ['Conecte', 'Abra o Gmail e digite a URL do seu Odoo, ou clique em “Detectar Odoo automaticamente”. Se você já está conectado ao Odoo, não precisa de mais nada.'], ['Trabalhe', 'Abra um e-mail: o painel mostra o contato e tudo o que ele tem no Odoo.']],
               alt='O formulário de conexão da extensão: só pede a URL do seu Odoo'),
    privacy=dict(title='Seus e-mails e seu Odoo não passam por nós.', body='A extensão fala direto com o seu Odoo, com o seu próprio usuário: você vê e altera só o que o Odoo já permite.', link='Como tratamos seus dados'),
    reviews=dict(title='Quem usa, recomenda.', stats='{users} usuários em {countries} países.', stars='5 de 5 estrelas'),
    pricing=dict(title='Comece grátis. Passe para o Plus quando precisar.', per='/mês', perAnual='/ano',
                 free=dict(name='Grátis', note='Sem cartão e sem limite de tempo.', items=['Ver contatos e informações da empresa', 'Criar oportunidades, tarefas e tickets', 'Registrar e-mails no Odoo', 'Ver 5 registros por seção']),
                 plus=dict(name='Plus', note='Ou {anual} por ano, 20% a menos.', taxes='Impostos não incluídos.', cta='Testar o Plus por 14 dias',
                           items=['Tudo do plano Grátis', 'Pesquisa em tempo real em oportunidades, tarefas e tickets', 'Todos os registros de cada seção, por páginas', 'Suporte a várias empresas', 'Avisos do Odoo organizados no Gmail'],
                           trial='Você ativa o teste pelo painel no Gmail. É preciso cartão: se cancelar antes dos 14 dias, nada é cobrado.'),
                 compare='Ver a comparação completa', teams='Ver os planos para equipes'),
    faq=dict(title='Perguntas frequentes', items=[
        ['Funciona com o Odoo Online?', 'Sim, em qualquer plano do Odoo Online, e também com o Odoo.sh e com servidores próprios, da versão 14 à 20, Community e Enterprise.'],
        ['Qual é a diferença para o plugin oficial do Odoo?', 'O plugin oficial é um complemento do Google Workspace. Até o Odoo 19.1, num Odoo próprio é preciso alterar o código dele; a partir do 19.2 aceita qualquer domínio se o seu Odoo for acessível pela internet. A extensão funciona no seu navegador, também com um Odoo da sua rede interna, e adiciona orçamentos, pedidos e informações financeiras ao painel.'],
        ['Preciso de uma chave de API?', 'Não. Basta a URL do seu Odoo e a sua sessão. A chave de API só é necessária para o registro automático do Plus, que está em beta privado.'],
        ['Por que o Chrome avisa que ela pode ler meus dados?', 'Para mostrar o painel no Gmail e falar com o seu Odoo, a extensão precisa de acesso ao Gmail e ao odoo.com, e o Chrome avisa sempre que uma extensão pede esse acesso. Se o seu Odoo tem domínio próprio, ao conectar ela pede acesso só a esse domínio.'],
        ['Serve para a equipe toda?', 'Sim. Cada pessoa instala a extensão. Com o plano Team, a partir de 3 pessoas, vocês pagam o Plus com uma única fatura, e o preço por pessoa cai 20% a partir de 5 e 28% a partir de 10.'],
        ['Posso cancelar o Plus quando quiser?', 'Sim. Você continua com o Plus até o fim do período pago e depois volta ao plano gratuito.'],
        ['E se eu usar o Outlook?', 'Estamos avaliando uma versão para o Outlook. Entre na lista de espera e avisaremos você.']]),
    close=dict(title='Seu Odoo, ao lado de cada e-mail.', pricing='Ver os preços', line=['Plano gratuito', 'Para o Chrome no computador']),
    install='Instalar grátis', moneda=True)

T['nl'] = dict(
    hero=dict(title='Uw Odoo, naast elke e-mail.', subtitle='Odoo-integratie voor Gmail. Verbindt in 30 seconden met de URL van uw Odoo: zonder API-sleutel, zonder code.', how='Bekijk hoe het werkt',
              compat=['Odoo 14 tot 20 · Community en Enterprise', 'Odoo.sh, eigen server of Odoo Online, met elk abonnement'], price=['Gratis abonnement · Plus, {price} per maand', 'Voor Chrome op de computer'],
              featured='Uitgelicht in de Chrome Web Store', imgAlt='Gmail met het Odoo-paneel rechts van de e-mail: contact, verkoopkansen en taken'),
    features=dict(title='Wat Odoo weet, zonder uw inbox te verlaten.',
                  who=dict(title='U weet met wie u praat.', body='Als u een e-mail opent, toont het paneel het contact en zijn bedrijf in Odoo. U registreert hem met één klik in Odoo, met bijlagen en geschiedenis.', alt='Odoo-contact in het paneel met de knop E-mail registreren'),
                  opps=dict(title='Zijn verkoopkansen, met bedrag en fase.', body='U ziet wat er openstaat met dat contact en maakt een nieuwe verkoopkans aan zonder naar Odoo te gaan.', alt='Verkoopkansen van het contact in het paneel'),
                  tasks=dict(title='Taken en tickets, zonder te zoeken.', body='Projecten en support van hetzelfde contact, in hetzelfde paneel. Met Plus zoekt u in alles en ziet u elk record.', alt='Taken van het contact in het paneel')),
    steps=dict(title='In twee minuten aan de slag.', items=[['Installeer', 'Voeg de extensie toe vanuit de Chrome Web Store, in Chrome op de computer.'], ['Verbind', 'Open Gmail en typ de URL van uw Odoo, of klik op „Odoo automatisch detecteren”. Bent u al aangemeld bij Odoo, dan is er niets meer nodig.'], ['Werk', 'Open een e-mail: het paneel toont het contact en alles wat het in Odoo heeft.']],
               alt='Het verbindingsformulier van de extensie: het vraagt alleen de URL van uw Odoo'),
    privacy=dict(title='Uw e-mails en uw Odoo gaan niet via ons.', body='De extensie praat rechtstreeks met uw Odoo, met uw eigen gebruiker: u ziet en wijzigt alleen wat Odoo u al toestaat.', link='Hoe wij met uw gegevens omgaan'),
    reviews=dict(title='Dat zeggen de gebruikers.', stats='{users} gebruikers in {countries} landen.', stars='5 van de 5 sterren'),
    pricing=dict(title='Begin gratis. Stap over op Plus als u het nodig hebt.', per='/maand', perAnual='/jaar',
                 free=dict(name='Gratis', note='Zonder kaart en zonder tijdslimiet.', items=['Contacten en bedrijfsinfo bekijken', 'Verkoopkansen, taken en tickets aanmaken', 'E-mails in Odoo registreren', '5 records per onderdeel bekijken']),
                 plus=dict(name='Plus', note='Of {anual} per jaar, 20% minder.', taxes='Exclusief btw.', cta='Probeer Plus 14 dagen',
                           items=['Alles uit het gratis abonnement', 'Realtime zoeken in verkoopkansen, taken en tickets', 'Alle records van elk onderdeel, per pagina', 'Ondersteuning voor meerdere bedrijven', 'Odoo-meldingen geordend in Gmail'],
                           trial='U start de proef vanuit het paneel in Gmail. Er is een kaart nodig: als u vóór de 14 dagen opzegt, wordt er niets in rekening gebracht.'),
                 compare='Bekijk de volledige vergelijking', teams='Bekijk de abonnementen voor teams'),
    faq=dict(title='Veelgestelde vragen', items=[
        ['Werkt het met Odoo Online?', 'Ja, met elk abonnement van Odoo Online, en ook met Odoo.sh en eigen servers, van versie 14 tot 20, Community en Enterprise.'],
        ['Wat is het verschil met de officiële plug-in van Odoo?', 'De officiële plug-in is een add-on voor Google Workspace. Tot Odoo 19.1 moet u bij een eigen Odoo de code aanpassen; vanaf 19.2 accepteert hij elk domein als uw Odoo vanaf internet bereikbaar is. De extensie werkt vanuit uw browser, ook met een Odoo in uw interne netwerk, en voegt offertes, orders en financiële informatie toe aan het paneel.'],
        ['Heb ik een API-sleutel nodig?', 'Nee. De URL van uw Odoo en uw sessie zijn genoeg. De API-sleutel is alleen nodig voor de automatische registratie van Plus, die in private bèta is.'],
        ['Waarom waarschuwt Chrome dat ze mijn gegevens kan lezen?', 'Om het paneel in Gmail te tonen en met uw Odoo te praten, heeft de extensie toegang nodig tot Gmail en odoo.com, en Chrome waarschuwt altijd als een extensie om die toegang vraagt. Heeft uw Odoo een eigen domein, dan vraagt ze bij het verbinden alleen toegang tot dat domein.'],
        ['Is het geschikt voor het hele team?', 'Ja. Iedereen installeert de extensie. Met het Team-abonnement, vanaf 3 personen, betaalt u Plus met één factuur, en de prijs per persoon daalt met 20% vanaf 5 en 28% vanaf 10.'],
        ['Kan ik Plus op elk moment opzeggen?', 'Ja. U houdt Plus tot het einde van de betaalde periode en gaat daarna terug naar het gratis abonnement.'],
        ['En als ik Outlook gebruik?', 'We onderzoeken een versie voor Outlook. Schrijf u in op de wachtlijst, dan laten we het u weten.']]),
    close=dict(title='Uw Odoo, naast elke e-mail.', pricing='Bekijk de prijzen', line=['Gratis abonnement', 'Voor Chrome op de computer']),
    install='Gratis installeren', moneda=True)

T['pl'] = dict(
    hero=dict(title='Twoje Odoo obok każdego e-maila.', subtitle='Integracja Odoo z Gmailem. Łączy się w 30 sekund przez adres URL Twojego Odoo: bez klucza API, bez kodu.', how='Zobacz, jak działa',
              compat=['Odoo od 14 do 20 · Community i Enterprise', 'Odoo.sh, własny serwer lub Odoo Online, w dowolnym planie'], price=['Plan darmowy · Plus, {price} miesięcznie', 'Dla Chrome na komputerze'],
              featured='Wyróżnione w Chrome Web Store', imgAlt='Gmail z panelem Odoo po prawej stronie e-maila: kontakt, szanse sprzedaży i zadania'),
    features=dict(title='To, co wie Odoo, bez wychodzenia ze skrzynki.',
                  who=dict(title='Wiesz, z kim rozmawiasz.', body='Po otwarciu e-maila panel pokazuje kontakt i jego firmę w Odoo. Zapisujesz go w Odoo jednym kliknięciem, z załącznikami i historią.', alt='Kontakt Odoo w panelu z przyciskiem Zapisz e-mail'),
                  opps=dict(title='Jego szanse sprzedaży, z kwotą i etapem.', body='Widzisz, co masz otwarte z tym kontaktem, i tworzysz nową szansę bez wchodzenia do Odoo.', alt='Szanse sprzedaży kontaktu w panelu'),
                  tasks=dict(title='Zadania i zgłoszenia, bez szukania.', body='Projekty i wsparcie tego samego kontaktu, w tym samym panelu. Z Plus przeszukujesz wszystkie i widzisz każdy rekord.', alt='Zadania kontaktu w panelu')),
    steps=dict(title='Gotowe w dwie minuty.', items=[['Zainstaluj', 'Dodaj rozszerzenie z Chrome Web Store, w Chrome na komputerze.'], ['Połącz', 'Otwórz Gmaila i wpisz adres URL swojego Odoo albo kliknij „Wykryj Odoo automatycznie”. Jeśli jesteś już zalogowany w Odoo, nic więcej nie trzeba.'], ['Pracuj', 'Otwórz e-mail: panel pokazuje kontakt i wszystko, co ma w Odoo.']],
               alt='Formularz połączenia rozszerzenia: pyta tylko o adres URL Twojego Odoo'),
    privacy=dict(title='Twoje e-maile i Twoje Odoo nie przechodzą przez nas.', body='Rozszerzenie rozmawia bezpośrednio z Twoim Odoo, z Twoim własnym użytkownikiem: widzisz i zmieniasz tylko to, na co Odoo już Ci pozwala.', link='Jak traktujemy Twoje dane'),
    reviews=dict(title='Tak mówią ci, którzy z niego korzystają.', stats='{users} użytkowników w {countries} krajach.', stars='5 na 5 gwiazdek'),
    pricing=dict(title='Zacznij za darmo. Przejdź na Plus, gdy będziesz potrzebować.', per='/mies.', perAnual='/rok',
                 free=dict(name='Darmowy', note='Bez karty i bez limitu czasu.', items=['Podgląd kontaktów i danych firmy', 'Tworzenie szans sprzedaży, zadań i zgłoszeń', 'Zapisywanie e-maili w Odoo', 'Podgląd 5 rekordów na sekcję']),
                 plus=dict(name='Plus', note='Lub {anual} rocznie, 20% mniej.', taxes='Bez podatków.', cta='Wypróbuj Plus przez 14 dni',
                           items=['Wszystko z planu darmowego', 'Wyszukiwanie w czasie rzeczywistym w szansach, zadaniach i zgłoszeniach', 'Wszystkie rekordy każdej sekcji, strona po stronie', 'Obsługa wielu firm', 'Powiadomienia Odoo uporządkowane w Gmailu'],
                           trial='Okres próbny włączasz z panelu w Gmailu. Wymagana jest karta: jeśli anulujesz przed upływem 14 dni, nic nie zapłacisz.'),
                 compare='Zobacz pełne porównanie', teams='Zobacz plany dla zespołów'),
    faq=dict(title='Najczęstsze pytania', items=[
        ['Czy działa z Odoo Online?', 'Tak, w dowolnym planie Odoo Online, a także z Odoo.sh i własnymi serwerami, od wersji 14 do 20, Community i Enterprise.'],
        ['Czym różni się od oficjalnej wtyczki Odoo?', 'Oficjalna wtyczka to dodatek do Google Workspace. Do Odoo 19.1 przy własnym Odoo wymaga zmiany jej kodu; od 19.2 akceptuje każdą domenę, jeśli Twoje Odoo jest dostępne z internetu. Rozszerzenie działa w Twojej przeglądarce, także z Odoo w sieci wewnętrznej, i dodaje do panelu oferty, zamówienia i informacje finansowe.'],
        ['Czy potrzebuję klucza API?', 'Nie. Wystarczą adres URL Twojego Odoo i Twoja sesja. Klucz API jest potrzebny tylko do automatycznego zapisywania w Plus, które jest w prywatnej becie.'],
        ['Dlaczego Chrome ostrzega, że może czytać moje dane?', 'Aby pokazać panel w Gmailu i rozmawiać z Twoim Odoo, rozszerzenie potrzebuje dostępu do Gmaila i odoo.com, a Chrome ostrzega zawsze, gdy rozszerzenie prosi o taki dostęp. Jeśli Twoje Odoo ma własną domenę, przy łączeniu prosi o dostęp tylko do niej.'],
        ['Czy nadaje się dla całego zespołu?', 'Tak. Każda osoba instaluje rozszerzenie. W planie Team, od 3 osób, płacicie za Plus jedną fakturą, a cena za osobę spada o 20% od 5 osób i o 28% od 10.'],
        ['Czy mogę anulować Plus w dowolnym momencie?', 'Tak. Plus działa do końca opłaconego okresu, a potem wracasz do planu darmowego.'],
        ['A jeśli używam Outlooka?', 'Rozważamy wersję dla Outlooka. Zapisz się na listę oczekujących, a damy Ci znać.']]),
    close=dict(title='Twoje Odoo obok każdego e-maila.', pricing='Zobacz ceny', line=['Plan darmowy', 'Dla Chrome na komputerze']),
    install='Zainstaluj za darmo', moneda=False)

if __name__ == '__main__':
    for l, x in T.items():
        p = os.path.join(RAIZ, 'locales', f'{l}.json')
        d = json.load(open(p, encoding='utf-8'))
        x = dict(x)
        d['nav']['install'] = x.pop('install')
        m = precios(x.pop('moneda'))
        x['pricing']['free']['price'] = m['free']
        x['pricing']['plus']['price'] = m['plus']
        x['pricing']['plus']['annualPrice'] = m['anual'] if l not in ('en',) else '$182.40'
        assert 'portada' not in d, l
        d['portada'] = x
        open(p, 'w', encoding='utf-8').write(json.dumps(d, ensure_ascii=False, indent=2) + '\n')
    print('ok', len(T))
