/* =========================================================
   AFFAIRE 1 — L'Affaire du Manoir Rougemont  (★ — initiation)
   ========================================================= */
window.CASES = window.CASES || [];
CASES.push({
  id: 'manoir', num: 1, titre: "L'Affaire du Manoir Rougemont", sous: 'Le poison du 14 novembre',
  difficulte: 1, duree: '40–60 min', xp: 120, ico: '🍷', dossier: 'N° 47-B', lieuTxt: 'Manoir Rougemont, Sologne', date: 'Jeudi 14 novembre',
  accroche: 'Un industriel empoisonné dans sa bibliothèque. Quatre suspects, un mensonge, une fenêtre ouverte.',
  victime: { nom: 'Édouard Rougemont', age: 61, profession: 'Industriel', cause: 'Empoisonnement', heure: 'vers 21 h 47',
    look: { skin: '#d6ad88', hair: '#bdb6a8', style: 'gray', beard: 'stache', glasses: true, clothes: '#2b2a33', collar: 'suit', extra: 'tie', bg: '#5a4a38' } },
  briefing: `<p>Inspecteur, nous vous confions cette enquête. <b>Édouard Rougemont</b>, riche industriel, a été retrouvé sans vie dans la bibliothèque de son manoir, un verre de vin renversé à ses côtés. Le médecin légiste soupçonne un <b>empoisonnement</b>.</p>
  <p>Quatre personnes se trouvaient au manoir ou dans ses environs cette nuit-là : son épouse, son associé, sa gouvernante et son neveu. <b>L'une d'elles ment.</b> À vous de démêler le vrai du faux.</p>
  <p class="tip">💡 <b>Comment jouer :</b> fouillez les pièces, ramassez les indices, interrogez chacun (choisissez votre ton !), puis reliez vos pièces sur le <b>Tableau d'enquête</b> pour en tirer des déductions. Pensez à faire analyser certains objets au laboratoire.</p>`,
  depart: ['rapport'],

  lieux: [
    { id: 'bibliotheque', nom: 'La bibliothèque', deco: 'bibliotheque', map: [34, 4, 32, 22],
      desc: "Le lieu du crime. Le corps a été emporté, mais la pièce est restée en l'état : un verre renversé, une horloge brisée, une fenêtre grande ouverte sur la nuit.",
      objets: [
        { clue: 'horloge', x: 22, y: 24, ico: '🕰️', label: 'Horloge brisée' },
        { clue: 'verre', x: 66, y: 53, ico: '🍷', label: 'Verre renversé' },
        { clue: 'carafe', x: 56, y: 50, ico: '🍾', label: 'Carafe de vin' },
        { clue: 'bouton_manchette', x: 42, y: 78, ico: '🔘', label: 'Reflet sur le tapis' },
        { clue: 'fenetre', x: 82, y: 22, ico: '🪟', label: 'Fenêtre ouverte' },
        { clue: 'tissu', x: 76, y: 40, ico: '🧵', label: 'Loquet de la fenêtre', req: ['fenetre'] },
        { clue: 'coffre', x: 47, y: 27, ico: '🖼️', label: 'Tableau de famille' },
        { clue: 'note', x: 60, y: 80, ico: '🧥', label: 'Vêtements de la victime' }
      ] },
    { id: 'bureau', nom: "Le bureau d'Édouard", deco: 'bureau', map: [4, 4, 28, 22],
      desc: "Le bureau personnel d'Édouard Rougemont. Rangé avec méthode, jusqu'à la maniaquerie.",
      objets: [
        { clue: 'telephone', x: 44, y: 55, ico: '📱', label: 'Téléphone portable' },
        { clue: 'agenda', x: 60, y: 56, ico: '📔', label: 'Agenda en cuir' },
        { clue: 'photo_fondation', x: 42, y: 27, ico: '🖼️', label: 'Photographie encadrée' }
      ] },
    { id: 'hall', nom: "Le hall d'entrée", deco: 'hall', map: [34, 30, 32, 14],
      desc: "Un vaste hall aux dalles en damier. De là, on voit la porte de la cuisine, l'escalier et la bibliothèque.",
      objets: [
        { clue: 'registre', x: 28, y: 50, ico: '📒', label: 'Registre du portier' },
        { clue: 'horloge_hall', x: 14, y: 40, ico: '🕰️', label: 'Horloge comtoise' }
      ] },
    { id: 'salon', nom: "Le boudoir d'Hélène", deco: 'salon', map: [4, 30, 28, 22],
      desc: "Le petit salon d'Hélène Rougemont. Parfum capiteux, magazines, et une odeur de secret.",
      objets: [
        { clue: 'programme', x: 55, y: 58, ico: '🎟️', label: "Programme de l'Opéra" },
        { clue: 'sac_helene', x: 22, y: 64, ico: '👜', label: 'Sac à main' }
      ] },
    { id: 'cuisine', nom: 'La cuisine', deco: 'cuisine', map: [68, 30, 28, 22], req: [],
      desc: "Le royaume de Camille Dubois. Tout y est impeccable, jusqu'au cahier de comptes posé près du fourneau.",
      objets: [
        { clue: 'cahier_cirage', x: 62, y: 52, ico: '📓', label: 'Cahier de la gouvernante' },
        { clue: 'raticide', x: 24, y: 68, ico: '☠️', label: 'Placard sous l\'évier' }
      ] },
    { id: 'jardin', nom: 'Le jardin', deco: 'jardin', map: [68, 4, 28, 22], req: ['fenetre'],
      desc: "Sous la fenêtre de la bibliothèque, la terre est meuble. Une nuit froide, du brouillard, et un portail de service au fond du parc.",
      objets: [
        { clue: 'empreinte', x: 24, y: 78, ico: '👞', label: 'Plate-bande piétinée' },
        { clue: 'portail', x: 50, y: 58, ico: '🚪', label: 'Portail de service' }
      ] }
  ],

  indices: {
    rapport: { type: 'document', ico: '📋', titre: 'Rapport préliminaire', stamp: 'CONFIDENTIEL', heure: '22:20', heureTxt: 'Décès constaté par le Dr Perrin',
      txt: `<p><b>Victime :</b> Édouard Rougemont, 61 ans, industriel.<br><b>Découverte :</b> 22 h 05 par Camille Dubois, gouvernante.<br><b>Décès constaté :</b> 22 h 20 par le Dr Perrin, médecin de famille.</p>
      <p>Convulsions caractéristiques : <i>« intoxication aiguë à effet rapide »</i>. La mort remonterait à <b>moins d'une demi-heure avant la découverte</b>. Verre de vin renversé, fenêtre de la bibliothèque ouverte.</p>
      <p>Quatre personnes ont été entendues sommairement. Aucune n'a été placée en garde à vue.</p>` },
    horloge: { type: 'objet', ico: '🕰️', titre: 'Horloge arrêtée', heure: '21:47', heureTxt: 'Horloge brisée dans la chute',
      txt: `<p>L'horloge de la bibliothèque est tombée de son socle au moment où la victime s'est effondrée en se retenant à la console. Le verre est brisé, les aiguilles sont figées sur <b>21 h 47</b>.</p><p class="note">Le médecin confirme : l'heure est cohérente avec la rigidité du corps.</p>` },
    verre: { type: 'objet', ico: '🍷', titre: 'Verre de vin', pour: [],
      txt: `<p>Un verre à pied renversé sur le tapis. Au fond, un <b>résidu blanchâtre</b>, amer à l'odeur. Une seule personne semble avoir bu dans ce verre.</p>`,
      lab: { gives: ['labo_verre'] } },
    labo_verre: { type: 'analyse', ico: '🧪', titre: 'Analyse du verre', stamp: 'LABORATOIRE',
      txt: `<p><b>Substance identifiée : strychnine.</b> Alcaloïde extrêmement toxique, à action rapide : les premiers symptômes apparaissent en 10 à 20 minutes.</p><p>La concentration est très élevée : le poison a été versé <b>directement dans le verre</b>, en grande quantité.</p>` },
    carafe: { type: 'objet', ico: '🍾', titre: 'Carafe de pomerol',
      txt: `<p>Une carafe à demi pleine, posée sur le bureau. Le vin y est limpide, le bouchon en place.</p>`,
      lab: { gives: ['labo_carafe'] } },
    labo_carafe: { type: 'analyse', ico: '🧪', titre: 'Analyse de la carafe', stamp: 'LABORATOIRE',
      txt: `<p><b>Aucune trace de poison.</b> Le pomerol est sain. Le poison n'a donc pas été mélangé au vin en cave ou à l'avance : il a été ajouté <b>dans le verre</b>, au moment où la victime allait boire.</p>` },
    bouton_manchette: { type: 'objet', ico: '🔘', titre: 'Bouton de manchette « A.M. »', pour: [],
      txt: `<p>Un bouton de manchette en argent, gravé des initiales <b>A.M.</b>, retrouvé sous le bureau, à moitié enfoncé dans le tapis. Il n'a pas pu tomber là cette nuit… ou si ?</p><p class="note">Seul Antoine Marchand a ces initiales parmi les habitants du manoir.</p>` },
    fenetre: { type: 'objet', ico: '🪟', titre: 'Fenêtre grande ouverte',
      txt: `<p>La fenêtre à guillotine est <b>grande ouverte</b>. Le loquet est tordu comme si quelqu'un l'avait forcé de l'intérieur, en sortant en hâte. Une nuit glaciale s'engouffre dans la pièce.</p><p class="note">Quelqu'un a quitté la pièce par ici. Le jardin est à explorer.</p>` },
    tissu: { type: 'objet', ico: '🧵', titre: 'Fibres de laine verte', pour: [],
      txt: `<p>Un petit lambeau de laine <b>verte</b>, bouclée, coincé dans le loquet de la fenêtre. Il provient d'un vêtement chaud.</p>`,
      lab: { gives: ['labo_tissu'] } },
    labo_tissu: { type: 'analyse', ico: '🧪', titre: 'Analyse des fibres', stamp: 'LABORATOIRE',
      txt: `<p>Laine vierge, tissage <b>« donegal »</b> vert mousse, d'origine irlandaise. Étoffe de veste ou de manteau d'homme, plutôt coûteuse. Pas de sang, pas de peau.</p>` },
    coffre: { type: 'objet', ico: '🔐', titre: 'Coffre-fort mural', pour: [],
      txt: `<p>Derrière le grand portrait de famille, un <b>coffre-fort mural</b>. Il se ferme par une serrure à code à <b>quatre chiffres</b>. Édouard était sentimental : peut-être a-t-il choisi une date qui comptait…</p>`,
      puzzle: { type: 'code', len: 4, answer: '1987', hint: "Une date importante dans la vie de l'entreprise (fondation ?). Cherchez une photo ou interrogez ceux qui connaissaient Édouard.", okMsg: 'Le coffre s\'ouvre !', gives: ['livres_comptes', 'lettre_audit'] },
      txtOk: `<p>Dans le coffre : <b>un livre de comptes</b> et <b>une lettre</b> d'Édouard, tous deux soigneusement rangés.</p>` },
    livres_comptes: { type: 'document', ico: '📒', titre: 'Les vrais livres de comptes', stamp: 'PIÈCE À CONVICTION',
      txt: `<p>Le grand livre privé d'Édouard, tenu en parallèle de la comptabilité officielle. Douze virements entourés au stylo rouge, <b>entre mars et octobre</b>, vers une société : <b>« Lacroix Conseil SARL »</b>.</p><p>Total détourné : <b>480 000 €</b>. Chaque virement est contresigné <i>« V.L. »</i>.</p>` },
    lettre_audit: { type: 'document', ico: '✉️', titre: "Lettre à l'expert-comptable", stamp: 'CONFIDENTIEL',
      txt: `<p><i>« Cher Maître Delacour, vos soupçons étaient fondés. Je vous confirme <b>l'audit complet</b> de la société pour <b>lundi 17, à 9 h</b>. Je veux savoir l'étendue du pillage avant d'agir en justice.</i></p><p><i>Je vous demande la plus grande discrétion : <b>Victor ne doit rien savoir</b>. Je ne le crois plus capable de rien. — É.R. »</i></p>` },
    note: { type: 'document', ico: '📜', titre: 'Billet codé', stamp: 'À DÉCHIFFRER',
      txt: `<p>Un papier plié en quatre, caché dans la doublure de la veste de la victime. Il est écrit en lettres capitales, mais le texte ne veut rien dire : <b>chaque lettre a été décalée dans l'alphabet</b> du même nombre de rangs (code de César).</p>`,
      puzzle: { type: 'caesar', cipher: 'CPJAVY AYBXBL SLZ JVTWALZ PS CLBA TH TVYA', shift: 7, clair: 'VICTOR TRUQUE LES COMPTES IL VEUT MA MORT',
        hint: 'Tournez la molette du décodeur jusqu\'à ce que le texte devienne lisible.', okMsg: 'Message déchiffré !' },
      txtOk: `<p>Écrit de la main d'Édouard, de son vivant : il redoutait son associé et l'avait écrit en code, au cas où.</p>` },
    telephone: { type: 'message', ico: '📱', titre: "Téléphone d'Édouard",
      txt: `<p>Le portable d'Édouard, déverrouillé (il n'avait jamais mis de code). Quatre conversations de l'après-midi et de la soirée :</p>`,
      sms: [
        { who: 'Maître Delacour', msgs: [['in', '16:10', 'Audit confirmé pour lundi 9 h. J\'apporterai les relevés bancaires.'], ['out', '16:14', 'Parfait. Pas un mot à Victor.']] },
        { who: 'Antoine (neveu)', msgs: [['in', '17:55', 'Mon oncle, je dois te voir ce soir, c\'est urgent. Je suis à la maison.'], ['out', '18:03', 'Passe à la bibliothèque vers 19 h 30. Cinq minutes.']] },
        { who: 'Hélène', msgs: [['out', '18:40', 'Tu rentres tard ce soir ?'], ['in', '18:42', 'Opéra, puis dîner chez les Marvier. Ne m\'attends pas.']] },
        { who: 'Victor Lacroix', msgs: [['in', '19:12', 'Édouard, avant lundi il faut qu\'on s\'explique. Ne fais rien d\'irréparable.'], ['out', '19:20', 'Passe me voir plus tard. Je ne dors pas avant 22 h.']] }
      ] },
    agenda: { type: 'document', ico: '📔', titre: "Agenda d'Édouard",
      txt: `<p>Les pages de la semaine, à l'écriture serrée :</p><p><b>Mardi</b> — <i>A. : 20 000 € versés. Ses dettes de jeu sont soldées. Il m'a juré d'arrêter. Je veux le croire.</i></p><p><b>Jeudi 14</b> — <i>19 h 30 : A. (chèque). — H. : lui demander pourquoi elle me ment sur ses soirées. — Ce soir, dire à V. que tout est fini ?</i></p><p><b>Lundi 17</b> — <i>9 h, Delacour : AUDIT. V. ne doit rien savoir.</i></p>` },
    photo_fondation: { type: 'photo', ico: '🖼️', titre: 'Photo des fondateurs', photo: { ico: '🏭', cap: 'Rougemont & Lacroix — devant la première usine, 1987' },
      txt: `<p>Deux jeunes hommes souriants, en bleu de travail, devant une petite usine. Au dos, d'une écriture fine : <i>« Là où tout a commencé. »</i></p>` },
    registre: { type: 'document', ico: '📒', titre: 'Registre des visites',
      txt: `<p>Le registre où Camille note les allées et venues des visiteurs. Jeudi 14 :</p><p>— <b>19 h 25</b> : M. Antoine entre à la bibliothèque.<br>— <b>19 h 40</b> : M. Antoine monte dans sa chambre.<br>— <b>19 h 58</b> : M. Lacroix quitte le manoir.<br>— <b>20 h 00</b> : Madame sort pour l'Opéra.</p><p class="note">Rien n'est noté après 20 h 00.</p>` },
    horloge_hall: { type: 'objet', ico: '🕰️', titre: 'Horloge comtoise du hall',
      txt: `<p>La grande horloge du hall carillonne tous les quarts d'heure. Elle est <b>exacte</b> à la seconde : Camille la règle chaque dimanche. Elle sonne si fort qu'on l'entend jusque dans la cuisine.</p>` },
    programme: { type: 'document', ico: '🎟️', titre: "Programme de l'Opéra", heure: '21:10', heureTxt: 'Entracte à l\'Opéra',
      txt: `<p>« La Traviata », soirée du 14. Le programme est annoté au crayon, d'une écriture féminine : <i>« Entracte 21 h 10 → 21 h 55 »</i>. Le billet d'Hélène est déchiré à l'entrée de 20 h.</p><p class="note">Une heure et demie de spectacle, puis un long entracte. Où était Hélène pendant ce temps ?</p>` },
    sac_helene: { type: 'objet', ico: '👜', titre: "Pochette d'allumettes « Régina »",
      txt: `<p>Dans le sac de soirée d'Hélène, laissé entrouvert sur le sofa, une <b>pochette d'allumettes</b> de l'<b>hôtel Régina</b>, rue de Rivoli. Un hôtel de luxe, à vingt-cinq minutes de l'Opéra. Étrange pour une femme qui prétend n'avoir pas quitté sa loge.</p>` }, 
    cahier_cirage: { type: 'document', ico: '📓', titre: 'Cahier de la gouvernante',
      txt: `<p>Le cahier de Camille. Elle y note tout, dont <b>l'inventaire des chaussures</b> à cirer, par pointure :</p><p>— Monsieur Édouard : <b>43</b><br>— Madame : <b>38</b><br>— M. Antoine : <b>42</b><br>— M. Lacroix (bottes laissées au manoir pour la chasse) : <b>45</b><br>— Camille (moi) : <b>36</b></p>` },
    raticide: { type: 'objet', ico: '☠️', titre: 'Boîte de raticide', pour: [],
      txt: `<p>Sous l'évier, une boîte de <b>raticide à la strychnine</b>, déjà entamée. Elle n'est pas fermée à clé : tout le monde, dans la maison, sait où elle est.</p>` },
    empreinte: { type: 'objet', ico: '👞', titre: 'Empreinte de botte', pour: ['victor'],
      txt: `<p>Dans la plate-bande, juste sous la fenêtre : une empreinte profonde, de la boue encore humide. Un homme a <b>sauté de la fenêtre</b> et s'est réceptionné lourdement. Semelle de bottes de chasse, <b>pointure 45</b>.</p>` },
    portail: { type: 'objet', ico: '🚪', titre: 'Portail de service',
      txt: `<p>Le portail du fond du parc est <b>entrouvert</b>. Le cadenas n'est pas forcé : il a été <b>ouvert avec une clé</b>. Dans l'herbe, des traces de pneus d'une voiture garée un moment.</p>` },

    /* Témoignages (obtenus en interrogatoire) */
    alibi_victor: { type: 'temoignage', ico: '🗣️', titre: 'Déclaration de V. Lacroix', heure: '20:00', heureTxt: 'Victor affirme avoir quitté le manoir',
      txt: `<p><i>« J'ai quitté le manoir à 20 heures précises et je suis rentré chez moi, seul. »</i></p>` },
    veste_victor: { type: 'temoignage', ico: '🗣️', titre: 'Victor : « ma veste verte »',
      txt: `<p>Victor Lacroix reconnaît porter <b>une veste de laine verte</b>, « toujours la même », ce soir-là.</p>` },
    temoin_camille: { type: 'temoignage', ico: '👁️', titre: 'Témoignage de Camille', heure: '21:30', heureTxt: 'Camille voit Victor dans le hall',
      txt: `<p><i>« Vers 21 h 30, j'ai vu Monsieur Lacroix traverser le hall, vers la bibliothèque. Je suis sûre de l'heure : le carillon sonnait la demie. »</i></p>` },
    temoin_fenetre: { type: 'temoignage', ico: '🗣️', titre: 'Camille : la fenêtre', heure: '21:00', heureTxt: 'Camille ferme la fenêtre',
      txt: `<p>Camille a <b>fermé la fenêtre de la bibliothèque à 21 h</b>, comme chaque soir. Quand on a découvert le corps, elle était grande ouverte.</p>` },
    temoin_cles: { type: 'temoignage', ico: '🗣️', titre: 'Camille : les clés',
      txt: `<p>Trois personnes possèdent la clé du portail de service : Monsieur Édouard, Madame… et <b>Monsieur Lacroix</b>, « depuis toujours ».</p>` },
    alibi_antoine_camille: { type: 'temoignage', ico: '🗣️', titre: "Camille : l'alibi d'Antoine", heure: '21:25', heureTxt: 'Camille monte une tisane à Antoine',
      txt: `<p>À <b>21 h 25</b>, Camille a monté une tisane à Antoine, dans sa chambre : il était en pyjama, au lit, son livre à la main. Et il y est resté, le carillon l'aurait trahi.</p>` },
    confidence_camille: { type: 'temoignage', ico: '🗣️', titre: 'Camille : la confidence',
      txt: `<p><i>« Il y a un mois, Monsieur m'a dit : "Si jamais il m'arrive malheur, le coffre s'ouvre avec l'année où tout a commencé." Je n'ai jamais compris ce qu'il voulait dire. »</i></p>` },
    dispute: { type: 'temoignage', ico: '🗣️', titre: 'Hélène : les disputes',
      txt: `<p>Hélène affirme qu'Édouard <b>se disputait avec Victor depuis des semaines</b> pour des histoires d'argent, au téléphone, en criant.</p>` },
    alibi_helene: { type: 'temoignage', ico: '🗣️', titre: "Déclaration d'Hélène", heure: '20:00', heureTxt: "Hélène affirme être restée à l'Opéra",
      txt: `<p><i>« J'étais à l'Opéra depuis 20 h, je n'ai pas quitté ma loge. Puis dîner chez les Marvier. »</i></p>` },
    alibi_antoine: { type: 'temoignage', ico: '🗣️', titre: "Déclaration d'Antoine",
      txt: `<p>Antoine affirme avoir passé <b>toute la soirée dans sa chambre</b>, à lire. Il porte du noir, chausse du <b>42</b> et déteste la laine.</p>` },
    aveu_antoine: { type: 'temoignage', ico: '🗣️', titre: "Antoine : sa visite de 19 h 30", heure: '19:30', heureTxt: 'Antoine voit son oncle',
      txt: `<p>Antoine avoue être passé à la bibliothèque à 19 h 30 pour supplier son oncle d'effacer ses dettes. Édouard lui a fait un chèque. Il a dû y perdre son bouton de manchette. Puis il est monté. <b>Il n'a plus revu son oncle.</b></p>` },
    aveu_helene: { type: 'temoignage', ico: '🗣️', titre: "Hélène : la vérité sur sa soirée", heure: '21:10', heureTxt: "Hélène quitte l'Opéra à l'entracte",
      txt: `<p>Hélène avoue avoir <b>quitté l'Opéra à l'entracte</b> pour rejoindre son amant, <b>Maxime Delorme</b>, à l'hôtel Régina. Elle y est restée jusqu'à 23 h 30. Elle mentait par peur du scandale.</p>` },
    recu_hotel: { type: 'document', ico: '🧾', titre: "Reçu de l'hôtel Régina", heure: '21:30', heureTxt: 'Hélène à l\'hôtel Régina',
      txt: `<p>Facture de l'hôtel Régina, chambre 12, <b>arrivée 21 h 30, départ 23 h 30</b>. Réglée par carte au nom de Mme Rougemont. Le concierge peut confirmer.</p>` },
    aveu_victor: { type: 'temoignage', ico: '💥', titre: 'AVEUX de Victor Lacroix', stamp: 'AVEUX', heure: '21:47', heureTxt: 'Mort d\'Édouard',
      txt: `<p><i>« Il allait me ruiner. Lundi, l'audit… J'ai pris la strychnine sous l'évier le matin. Je suis revenu à 21 h 30 avec ma clé, on a parlé, j'ai versé le poison dans son verre pendant qu'il décrochait le téléphone. Quand Camille a remué dans le hall, j'ai sauté par la fenêtre. »</i></p>` }
  },

  suspects: [
    { id: 'victor', nom: 'Victor Lacroix', age: 63, role: "L'associé", ini: 'VL', color: '#3f6b43', trust0: 1,
      look: { skin: '#d9b08c', hair: '#8a8a8a', style: 'slick', beard: 'goatee', clothes: '#2f4a33', collar: 'suit', extra: 'tie', bg: '#4a5a46' },
      bio: "Cofondateur de l'entreprise, ami d'Édouard depuis 35 ans. Costumes impeccables, sourire de circonstance.",
      perso: ['Affable', 'Calculateur', 'Sûr de lui'],
      intro: "Un drame, un véritable drame. Édouard était comme un frère pour moi.",
      defaut: "Cette pièce ne prouve rien du tout, inspecteur. Posez-moi de vraies questions.",
      refuse: { press: "Je ne vois pas pourquoi je répondrais à cela. Montrez-moi d'abord vos preuves." },
      tone: { courtois: [0, 0], neutre: [0, 0], ferme: [0, 1] },
      topics: [
        { id: 'depart', q: 'À quelle heure avez-vous quitté le manoir ?', a: "À 20 heures précises. Je suis rentré chez moi, seul. Personne pour le confirmer, hélas.", gives: ['alibi_victor'] },
        { id: 'manteau', q: 'Que portiez-vous ce soir-là ?', a: "Ma veste de laine verte, celle que je porte toujours. Pourquoi cette question ? … Elle a dû s'accrocher quelque part, il manque un bout, d'ailleurs.", gives: ['veste_victor'] },
        { id: 'comptes', q: 'Qui gérait les comptes de la société ?', a: "Moi. Enfin, nous deux. Édouard avait récemment demandé un audit… une simple formalité, je vous assure." },
        { id: 'relation', q: 'Quelle était votre relation avec Édouard ?', a: "Fraternelle ! Trente-cinq ans d'amitié et de bataille côte à côte. Il était parfois soupçonneux, c'est vrai… l'âge, sans doute." },
        { id: 'cle', q: 'Aviez-vous une clé du manoir ?', a: "Bien sûr, depuis toujours. Mais je ne m'en suis pas servi ce soir. Je vous l'ai dit : j'étais chez moi." },
        { id: 'autres', q: 'Qui aurait pu en vouloir à Édouard ?', a: "Je n'aime pas accuser… mais Antoine a un goût du jeu prononcé, et Hélène des soirées bien mystérieuses. Voyez par vous-même." },
        { id: 'sms', q: 'Pourquoi lui avoir écrit « ne fais rien d\'irréparable » ?', req: ['telephone'], needPress: 2, a: "C'était… une façon de parler. Nous nous disputions sur la stratégie, rien de plus." }
      ],
      preuves: {
        telephone: { a: "Il m'a répondu « passe plus tard »… mais j'ai refusé, j'étais fatigué. C'est tout.", press: 1 },
        temoin_camille: { req: ['topic:victor:depart'], contradiction: true, press: 2, a: "Camille ? Elle a la vue basse et elle confond tout ! … Elle a pu me prendre pour quelqu'un d'autre." },
        tissu: { req: ['topic:victor:manteau'], contradiction: true, press: 2, a: "Du tissu vert ! La moitié des chasseurs de Sologne en portent. Ça ne prouve rien du tout." },
        empreinte: { req: ['pointure_victor'], press: 1, a: "J'ai des bottes, évidemment : je chasse ici depuis trente ans. Elles sont souvent restées au manoir." },
        livres_comptes: { contradiction: true, press: 2, a: "Ces virements… ce sont des honoraires de conseil, parfaitement réguliers ! Édouard était au courant de tout." },
        lettre_audit: { contradiction: true, press: 2, a: "Il… il a écrit ça ? Dans mon dos ? Après trente-cinq ans… (il pâlit) Ce n'est qu'une lettre." },
        portail: { req: ['temoin_cles'], press: 1, a: "Beaucoup de gens avaient la clé de ce portail." },
        labo_verre: { press: 0, a: "De la strychnine ? Mon Dieu… Quelle horreur. Mais il y en a sous tous les éviers de campagne !" }
      },
      secrets: [
        { id: 'aveu', crack: true, titre: 'Il craque !', press: 4, req: ['shown:victor:temoin_camille'], a: "Ça suffit ! … Oui, j'y suis retourné. Il allait me ruiner, m'envoyer en prison ! J'ai versé la strychnine dans son verre pendant qu'il décrochait le téléphone. Quand j'ai entendu Camille dans le hall, j'ai sauté par la fenêtre. Je… je n'avais pas le choix.", gives: ['aveu_victor'] }
      ] },

    { id: 'helene', nom: 'Hélène Rougemont', age: 48, role: "L'épouse", ini: 'HR', color: '#8a2e2e', trust0: 1,
      look: { skin: '#e3bf9f', hair: '#2a1a14', style: 'bob', clothes: '#7a1f27', collar: 'dress', extra: 'pearls', bg: '#5a3a3a' },
      bio: "Épouse d'Édouard depuis quinze ans. Élégante, réservée, toujours un peu ailleurs. Elle sortait beaucoup, ces derniers temps.",
      perso: ['Distante', 'Orgueilleuse', 'Cache quelque chose'],
      intro: "Je… je n'arrive pas à y croire. Qui a pu faire une chose pareille ?",
      defaut: "Je ne vois pas ce que cela vient faire là.",
      refuse: { trust: "Je ne parlerai pas de ma vie privée à quelqu'un qui me regarde comme une coupable.", press: "Je n'ai rien à ajouter." },
      tone: { courtois: [1, 0], neutre: [0, 0], ferme: [-1, 1] },
      topics: [
        { id: 'ou', q: 'Où étiez-vous à 21 h 47 ?', a: "À l'Opéra, voyons. J'y étais depuis 20 h, dans ma loge, sans la quitter. Puis un dîner chez les Marvier. Mon billet a été déchiré à l'entrée : vous pouvez vérifier.", gives: ['alibi_helene'] },
        { id: 'tenue', q: 'Quelle était votre tenue ce soir-là ?', a: "Ma robe de soirée rouge et mes escarpins. Du 38, si cela vous intéresse. Je déteste la boue, inspecteur." },
        { id: 'qui', q: "Qui en voulait à votre mari ?", a: "Édouard se disputait avec Victor depuis des semaines. Des histoires d'argent. Il criait au téléphone.", gives: ['dispute'] },
        { id: 'couple', q: 'Votre couple traversait-il une crise ?', needTrust: 2, a: "Nous vivions… chacun de notre côté. Il ne voyait plus que ses comptes. Je ne vous en dirai pas plus." },
        { id: 'testament', q: 'Savez-vous ce que contient son testament ?', a: "Je suppose que j'hérite. Si vous croyez que je l'ai tué pour cela, je vous trouve bien mesquin." },
        { id: 'soiree', q: 'Pourquoi avoir menti sur votre soirée ?', needTrust: 3, req: ['topic:helene:ou'], a: "Je… très bien. Ce n'est pas ce que vous croyez." }
      ],
      preuves: {
        programme: { req: ['topic:helene:ou'], contradiction: true, press: 2, a: "Le programme… j'ai dû griffonner n'importe quoi. Un entracte de 45 minutes, c'est long, on prend l'air…" },
        sac_helene: { req: ['topic:helene:ou'], contradiction: true, press: 2, a: "Mes allumettes… Je les ai ramassées n'importe où, voyons. Ce sont des choses qui traînent." },
        telephone: { press: 1, a: "Mon mari m'a envoyé un message, oui. Et ? Je lui ai répondu, comme toujours." },
        agenda: { trust: 0, press: 1, a: "« Elle me ment sur ses soirées »… Il m'espionnait donc ! C'est ignoble." }
      },
      secrets: [
        { id: 'amant_trust', titre: 'Une confidence', trust: 3, a: "Je vais vous dire la vérité. J'ai quitté l'Opéra à l'entracte. J'avais rendez-vous à l'hôtel Régina avec Maxime… Maxime Delorme. Nous nous voyons depuis un an. Je suis restée jusqu'à 23 h 30. Voici le reçu : le concierge se souviendra de moi. Je n'ai pas tué mon mari, je vous le jure.", gives: ['aveu_helene', 'recu_hotel'] },
        { id: 'amant_press2', titre: 'Elle cède', press: 3, req: ['shown:helene:sac_helene'], a: "Assez ! Oui, j'ai quitté l'Opéra à l'entracte. Hôtel Régina, avec Maxime Delorme. Voilà le reçu. Laissez-moi, je suis veuve depuis ce soir.", gives: ['aveu_helene', 'recu_hotel'] },
        { id: 'amant_press', titre: 'Elle cède', press: 3, req: ['shown:helene:programme'], a: "Assez ! Oui, j'ai quitté l'Opéra à l'entracte. Hôtel Régina, avec Maxime Delorme. Voilà le reçu. Maintenant, laissez-moi, je suis veuve depuis ce soir.", gives: ['aveu_helene', 'recu_hotel'] }
      ] },

    { id: 'camille', nom: 'Camille Dubois', age: 66, role: 'La gouvernante', ini: 'CD', color: '#6b4a7a', trust0: 2,
      look: { skin: '#e6c4a6', hair: '#d8d4cc', style: 'bun', clothes: '#4a3a52', collar: 'apron', bg: '#4a3d52' },
      bio: "Trente ans de service au manoir. Elle connaît chaque pièce, chaque pas, chaque secret. Timide avec la police.",
      perso: ['Loyale', 'Craintive', 'Observatrice'],
      intro: "J'ai servi Monsieur pendant trente ans. Jamais je n'aurais levé la main sur lui.",
      defaut: "Je… je ne sais pas ce que c'est, monsieur l'inspecteur.",
      refuse: { trust: "Je… je préfère ne rien dire. Je ne voudrais pas causer du tort à quelqu'un de la maison." },
      tone: { courtois: [1, 0], neutre: [0, 0], ferme: [-2, 1] },
      topics: [
        { id: 'ou', q: 'Où étiez-vous au moment du crime ?', a: "En cuisine, à récurer les casseroles. Mes chaussons ne font que du 36, regardez ces petits pieds." },
        { id: 'fenetre', q: 'La fenêtre de la bibliothèque était-elle ouverte ?', a: "Je l'avais fermée à 21 heures, comme tous les soirs. Quand on a trouvé Monsieur, elle était grande ouverte, et il faisait un froid de loup.", gives: ['temoin_fenetre'] },
        { id: 'cles', q: 'Qui possède une clé du portail de service ?', a: "Monsieur, Madame… et Monsieur Lacroix, depuis toujours. Les autres passent par la grande porte.", gives: ['temoin_cles'] },
        { id: 'ambiance', q: "Comment était l'ambiance ces derniers jours ?", a: "Tendue. Monsieur s'enfermait dans son bureau. Madame sortait beaucoup. Et le neveu, toujours à demander de l'argent…" },
        { id: 'antoine', q: 'Savez-vous où était Antoine ?', needTrust: 2, a: "Je lui ai monté sa tisane à 21 h 25, dans sa chambre. Il était en pyjama, sur son lit, avec un roman. Un pauvre garçon, mais pas un mauvais.", gives: ['alibi_antoine_camille'] },
        { id: 'vu', q: 'Avez-vous vu ou entendu quelque chose ?', needTrust: 3, a: "Oui… Vers 21 h 30, j'ai vu Monsieur Lacroix traverser le hall. Il avait dit être parti à 20 h, pourtant… il était bien là, avec son manteau vert. J'ai eu peur de dire du mal d'un monsieur de la maison.", gives: ['temoin_camille'] }
      ],
      preuves: {
        cahier_cirage: { a: "C'est mon cahier ! Je note tout, les pointures, les menus… Merci de ne pas le tacher.", trust: 1 },
        raticide: { a: "Il est sous l'évier depuis dix ans, pour les rats de la cave. Tout le monde le sait. Vous ne croyez pas que… ?", press: 0 },
        registre: { a: "C'est moi qui l'ai tenu. Je note tout ce que je vois passer dans le hall.", trust: 1 }
      },
      secrets: [
        { id: 'conf', titre: 'Une confidence', trust: 4, a: "Il y a un mois, Monsieur m'a dit : « Si jamais il m'arrive malheur, le coffre s'ouvre avec l'année où tout a commencé. » Je n'ai jamais compris ce qu'il voulait dire. Peut-être que vous, si.", gives: ['confidence_camille'] }
      ] },

    { id: 'antoine', nom: 'Antoine Marchand', age: 29, role: 'Le neveu', ini: 'AM', color: '#4a5a6b', trust0: 1,
      look: { skin: '#e1b99a', hair: '#1d1612', style: 'curly', clothes: '#1a1a20', collar: 'knit', bg: '#3c4a5a' },
      bio: "Neveu d'Édouard, 'étudiant' depuis dix ans. Joueur, dépensier, fier. Il vit aux crochets de son oncle.",
      perso: ['Orgueilleux', 'Impulsif', 'Endetté'],
      intro: "Mon oncle et moi n'étions pas proches, mais de là à le tuer...",
      defaut: "Je ne sais pas ce que c'est. Et je n'aime pas vos sous-entendus.",
      refuse: { trust: "Pourquoi vous répondrais-je ? Vous m'avez déjà condamné.", press: "Je ne dirai plus rien sans avocat." },
      tone: { courtois: [1, 0], neutre: [0, 0], ferme: [-1, 1] },
      topics: [
        { id: 'nuit', q: 'Que faisiez-vous cette nuit-là ?', a: "Dans ma chambre, à lire. Je porte du noir, toujours, et du 42. Je n'aime pas la laine, ça gratte.", gives: ['alibi_antoine'] },
        { id: 'dettes', q: "Aviez-vous des raisons d'en vouloir à votre oncle ?", a: "J'avais des dettes, c'est vrai. Mais mon oncle venait de les éponger. Pourquoi aurais-je tué ma poule aux œufs d'or ?" },
        { id: 'societe', q: 'Connaissiez-vous les affaires de la société ?', a: "Pas du tout. L'argent, c'était entre mon oncle et Victor. Moi, je ne touchais pas aux comptes." },
        { id: 'victor', q: 'Que pensez-vous de Victor Lacroix ?', a: "Un homme charmant… trop charmant. Mon oncle lui confiait tout, et lui sourit toujours. Je n'ai jamais aimé cette façon qu'il a de tout sourire." },
        { id: 'biblio', q: 'Êtes-vous passé à la bibliothèque dans la soirée ?', req: ['bouton_manchette'], needPress: 2, a: "…Oui. À 19 h 30. Mais ce n'est pas ce que vous croyez." }
      ],
      preuves: {
        bouton_manchette: { req: ['topic:antoine:nuit'], contradiction: true, press: 2, a: "Mon bouton ! Je le cherchais partout… Bon. D'accord. Ce n'est pas ce que vous pensez." },
        agenda: { trust: 2, a: "Vous voyez ! Il avait payé mes dettes. Je n'avais aucune raison de lui faire du mal. Il était la seule personne qui croyait encore en moi." },
        registre: { a: "19 h 25… oui. Et alors ? Je suis monté à 19 h 40." },
        telephone: { press: 1, a: "Oui, je lui avais écrit. Il m'a répondu de passer. C'est normal entre un oncle et son neveu." }
      },
      secrets: [
        { id: 'visite_trust', titre: 'Une confidence', trust: 3, a: "Très bien. Je suis passé à 19 h 30. Je l'ai supplié d'effacer mes dettes. Il m'a fait un chèque, en me disant que c'était la dernière fois. J'ai dû perdre mon bouton à ce moment-là. Je ne l'ai plus revu. Je jure que je n'ai pas touché à son verre.", gives: ['aveu_antoine'] },
        { id: 'visite_press', titre: 'Il avoue', press: 3, req: ['shown:antoine:bouton_manchette'], a: "D'accord ! J'y suis allé à 19 h 30. Il m'a fait un chèque. Je suis monté ensuite, je ne l'ai plus vu. C'est la vérité.", gives: ['aveu_antoine'] }
      ] }
  ],

  deductions: [
    { id: 'd_poison', a: 'labo_verre', b: 'labo_carafe', titre: 'Poison versé dans le verre', xp: 10,
      txt: "Le vin de la carafe est sain, mais le verre contient une dose massive de strychnine : <b>le poison a été versé dans le verre, au dernier moment.</b> L'empoisonneur était donc dans la pièce ce soir-là, après le dîner.",
      hint: "Comparez les résultats d'analyse du verre et de la carafe." },
    { id: 'd_raticide', a: 'raticide', b: 'labo_verre', titre: 'Origine de la strychnine',
      txt: "La strychnine provient très probablement du <b>raticide de la cuisine</b>. Mais n'importe qui, dans la maison, pouvait le prendre : ce n'est pas un indice contre quelqu'un en particulier.", hint: "D'où peut venir cette strychnine ?" },
    { id: 'd_tissu', a: 'tissu', b: 'veste_victor', req: ['labo_tissu'], titre: 'La veste verte de Victor',
      txt: "Laine verte « donegal » sur le loquet, et Victor lui-même porte une <b>veste de laine verte</b> à laquelle <b>il manque un morceau</b>. Il est passé par cette fenêtre.", hint: "Ce tissu vert vous rappelle-t-il le costume de quelqu'un ?" },
    { id: 'd_pointure', a: 'empreinte', b: 'cahier_cirage', titre: 'Pointure 45', facts: ['pointure_victor'],
      txt: "L'empreinte est une <b>pointure 45</b>. Dans le cahier de Camille, le seul à chausser du 45 est <b>Victor Lacroix</b> (Édouard : 43, Antoine : 42, Hélène : 38, Camille : 36).", hint: "Qui chausse du 45 dans cette maison ?" },
    { id: 'd_mensonge', a: 'alibi_victor', b: 'temoin_camille', titre: 'Victor a menti',
      txt: "Victor affirme avoir quitté le manoir à 20 h. Camille l'a vu traverser le hall à <b>21 h 30</b>, soit quinze minutes avant la mort. <b>Il était sur place</b> et a menti.", hint: "Deux témoignages ne collent pas : lesquels ?" },
    { id: 'd_texto', a: 'telephone', b: 'alibi_victor', titre: 'Un rendez-vous tardif',
      txt: "Victor a écrit à Édouard à 19 h 12 pour <i>« s'expliquer avant lundi »</i>, et Édouard lui a répondu de passer « plus tard ». Victor n'est donc pas parti sans projet de revenir.", hint: "Les SMS de la victime contredisent-ils l'alibi de Victor ?" },
    { id: 'd_presence', a: 'd_tissu', b: 'd_mensonge', titre: "Victor, l'homme de la fenêtre", facts: ['victor_present'],
      txt: "Menteur sur son heure de départ, présent à 21 h 30, vêtu d'une veste dont un morceau est resté à la fenêtre : <b>Victor Lacroix est l'homme qui a sauté de la fenêtre.</b>", hint: "Recoupez les deux déductions concernant Victor." },
    { id: 'd_portail', a: 'portail', b: 'temoin_cles', titre: 'La clé du portail',
      txt: "Le cadenas du portail a été ouvert avec une clé. Camille confirme que <b>Victor en possède une</b>. Sa voiture est restée garée derrière le parc.", hint: "Quelqu'un avait-il les clés du portail ?" },
    { id: 'd_compta', a: 'livres_comptes', b: 'lettre_audit', titre: 'Un audit qui fait peur', facts: ['mobile_audit'],
      txt: "Les livres révèlent <b>480 000 € détournés</b> vers « Lacroix Conseil ». La lettre annonce un <b>audit lundi à 9 h</b>. Quelqu'un avait tout à perdre : <b>le mobile est financier</b>.", hint: "Les livres de comptes et la lettre à Delacour racontent la même histoire." },
    { id: 'd_note', a: 'note', b: 'livres_comptes', req: ['ok:note'], titre: 'Édouard avait peur',
      txt: "Le billet codé (« Victor truque les comptes, il veut ma mort ») confirme les livres : Édouard savait qui le volait… et craignait pour sa vie.", hint: "Ce message codé prend tout son sens avec les livres du coffre." },
    { id: 'd_mobile', a: 'd_compta', b: 'victor', titre: 'Mobile : Victor', facts: ['mobile_ok'],
      txt: "Le détournement de 480 000 € et l'audit imminent donnent à Victor un <b>mobile écrasant</b> : sauver sa fortune et sa liberté.", hint: "Qui profitait de la disparition d'Édouard avant lundi ?" },
    { id: 'd_antoine1', a: 'agenda', b: 'antoine', refute: true, titre: 'Antoine : dettes réglées',
      txt: "Selon l'agenda, Édouard a <b>soldé les dettes d'Antoine</b> mardi, et lui a même fait un chèque ce soir. Antoine n'avait aucun intérêt à tuer son bienfaiteur.", hint: "Les dettes d'Antoine, un mobile ? Vérifiez l'agenda de l'oncle." },
    { id: 'd_antoine2', a: 'alibi_antoine_camille', b: 'antoine', refute: true, titre: 'Antoine : alibi',
      txt: "À 21 h 25, Camille a vu Antoine au lit dans sa chambre. Il n'aurait pas pu être à la bibliothèque à 21 h 47 sans traverser le hall sous ses yeux. <b>Antoine est hors de cause.</b>", hint: "Camille peut-elle confirmer où se trouvait Antoine ?" },
    { id: 'd_helene', a: 'recu_hotel', b: 'helene', refute: true, titre: "Hélène : alibi de fer",
      txt: "Hélène a menti sur sa soirée, mais pour cacher une liaison. Le reçu de l'hôtel Régina place Hélène <b>à 25 minutes du manoir</b>, de 21 h 30 à 23 h 30 : elle ne peut pas être l'empoisonneuse.", hint: "Le mensonge d'Hélène cache-t-il autre chose qu'un crime ?" }
  ],

  events: [
    { id: 'fausse_piste', req: ['bouton_manchette', 'telephone'], twist: { ico: '🎭', titre: 'Une piste trop belle ?',
      txt: "Un neveu endetté, un bouton de manchette sous le bureau, un SMS « c'est urgent »… Tout accuse Antoine. <b>C'est trop facile.</b> Méfiez-vous des coupables qui s'offrent si vite : vérifiez ses déclarations avant de l'accuser." } },
    { id: 'audit_twist', req: ['d_compta'], twist: { ico: '💥', titre: "L'audit de lundi",
      txt: "Un détournement de 480 000 €, une lettre d'audit : <b>Édouard allait faire tomber quelqu'un lundi.</b> L'affaire prend un nouveau visage : le meurtrier n'a pas agi par passion, mais par peur de la ruine." } },
    { id: 'presence_twist', req: ['d_presence'], twist: { ico: '🕵️', titre: 'La fenêtre parle',
      txt: "Victor était dans la pièce, vêtu de vert, et il en est sorti par la fenêtre. Il lui reste à s'expliquer : <b>confrontez-le</b> à vos preuves, et ne le lâchez pas." } }
  ],

  accusation: {
    questions: [
      { id: 'coupable', label: 'Qui a empoisonné Édouard Rougemont ?', type: 'suspect', right: 'victor' },
      { id: 'moyen', label: 'Comment le poison a-t-il été administré ?', right: 'verre', opts: [
        { id: 'carafe', txt: 'Versé dans la carafe de vin, bien avant la soirée' },
        { id: 'verre', txt: "Glissé dans son verre au dernier moment, pendant qu'il était distrait" },
        { id: 'diner', txt: 'Mélangé à son repas du soir' }] },
      { id: 'mobile', label: 'Quel était le mobile ?', right: 'audit', opts: [
        { id: 'heritage', txt: "L'héritage du manoir et de la fortune" },
        { id: 'dettes', txt: 'Des dettes de jeu à effacer' },
        { id: 'audit', txt: "Empêcher un audit qui révélerait un détournement de 480 000 €" },
        { id: 'amour', txt: 'Une jalousie amoureuse' }] },
      { id: 'fuite', label: "Comment l'assassin a-t-il quitté la pièce ?", right: 'fenetre', opts: [
        { id: 'porte', txt: "Par la grande porte du hall, comme si de rien n'était" },
        { id: 'fenetre', txt: 'Par la fenêtre, en sautant dans le jardin' },
        { id: 'secret', txt: 'Par un passage secret derrière la bibliothèque' }] }
    ],
    preuves: { need: 3, max: 4, good: ['d_mensonge', 'd_tissu', 'd_presence', 'd_pointure', 'd_compta', 'd_mobile', 'temoin_camille', 'tissu', 'empreinte', 'livres_comptes', 'lettre_audit', 'aveu_victor', 'veste_victor'] },
    endings: [
      { id: 'parfait', ton: 'win', base: 70, titre: 'Justice rendue', when: c => c.allRight && c.good >= c.need,
        txt: `<p>Face à vos preuves, Victor Lacroix s'effondre. <b>Il est arrêté dans la nuit.</b> L'audit de lundi aura bien lieu, mais devant un tribunal. Les 480 000 € sont retrouvés dans un compte au Luxembourg.</p><p>Hélène, libérée de tout soupçon, vendra le manoir. Antoine, lui, reprend ses études. Camille a droit à une médaille et à un thé.</p><p><i>« Un travail d'orfèvre, inspecteur. »</i></p>` },
      { id: 'bien_joue', ton: 'win', base: 58, titre: 'Coupable démasqué', when: c => c.culprit && c.good >= c.need,
        txt: `<p>Victor est bien le coupable, et il sera condamné. Mais quelques points de votre raisonnement restaient flous (méthode, mobile ou fuite) et l'avocat de la défense s'y engouffre. Le procès sera long.</p><p>L'affaire est résolue, mais pas avec toute la limpidité qu'on attendait de vous.</p>` },
      { id: 'non_lieu', ton: 'partial', base: 35, titre: 'Non-lieu', when: c => c.culprit,
        txt: `<p>Vous avez désigné le bon homme, mais <b>vos preuves sont minces</b>. L'avocat de Victor démonte vos arguments un à un : un bout de tissu ? du vert ? une pointure ? Le juge prononce un <b>non-lieu</b>.</p><p>Victor quitte la France un mois plus tard. Vous aviez raison, mais vous n'avez pas su le prouver. Rouvrir l'enquête demandera de nouveaux éléments.</p>` },
      { id: 'faux_antoine', ton: 'lose', base: 8, titre: 'Un innocent derrière les barreaux', when: c => c.ans.coupable === 'antoine',
        txt: `<p>Antoine Marchand, avec ses dettes et son bouton de manchette, est un coupable idéal. Il est jugé, condamné à vingt ans. <b>Il était innocent.</b></p><p>Victor Lacroix, lui, devient seul directeur de l'entreprise. L'audit est « reporté sine die ». Deux ans plus tard, la société fait faillite. Vous n'avez jamais cessé de penser à ce garçon…</p>` },
      { id: 'faux_helene', ton: 'lose', base: 8, titre: 'Veuve noire ?', when: c => c.ans.coupable === 'helene',
        txt: `<p>Hélène Rougemont est arrêtée. Son hôtel, son amant, ses mensonges… tout semble la désigner. Mais <b>elle était à l'hôtel Régina</b>. L'erreur judiciaire éclate au procès, trop tard : la presse vous éreinte.</p><p>Pendant ce temps, le véritable assassin ne s'est pas même fait interroger deux fois.</p>` },
      { id: 'faux_camille', ton: 'lose', base: 8, titre: 'Le mauvais maillon', when: c => c.ans.coupable === 'camille',
        txt: `<p>Accuser la gouvernante, qui a servi trente ans, est un scandale. Camille, <b>témoin principal</b> contre le vrai coupable, est brisée. Vous avez fait taire la seule personne qui avait tout vu.</p><p>Victor, lui, sourit à la sortie du tribunal.</p>` },
      { id: 'faux', ton: 'lose', base: 8, titre: 'Mauvaise piste', when: () => true,
        txt: `<p>Votre accusation ne tient pas. Le procureur la rejette, et le véritable meurtrier reste libre.</p>` }
    ]
  },

  verite: `<p><b>Ce qui s'est vraiment passé.</b> Victor Lacroix détournait des fonds depuis mars (480 000 €). Quand Édouard a commandé un audit pour lundi, il a compris que tout allait s'effondrer. Le jeudi matin, il a pris la <b>strychnine du raticide</b> sous l'évier. Il a quitté le manoir à 19 h 58 (le registre le prouve), mais il est revenu à <b>21 h 30</b> avec sa clé, sa voiture garée derrière le portail de service.</p>
  <p>Dans la bibliothèque, pendant qu'Édouard répondait au téléphone, il a versé le poison dans son <b>verre</b> (la carafe est saine). Entendant Camille dans le hall, il a quitté la pièce par la <b>fenêtre</b>, laissant un morceau de veste verte et une empreinte de botte 45 dans la plate-bande. Édouard est mort à <b>21 h 47</b>.</p>
  <p><b>Les fausses pistes :</b> Antoine (dettes, bouton de manchette) était venu à 19 h 30 pour un chèque et dormait ; Hélène mentait sur sa soirée pour cacher son amant à l'hôtel Régina ; Camille, la plus accablante des témoins, ne faisait que dire ce qu'elle avait vu.</p>`
});

/* Métadonnées pour le panneau d'hypothèses (pièces qui accusent / disculpent) */
(function (c) {
  const pour = { victor: ['tissu', 'labo_tissu', 'empreinte', 'temoin_camille', 'temoin_cles', 'portail', 'livres_comptes', 'lettre_audit', 'note', 'aveu_victor', 'veste_victor', 'cahier_cirage', 'telephone'] };
  const disc = { antoine: ['agenda', 'alibi_antoine_camille'], helene: ['recu_hotel'] };
  Object.entries(pour).forEach(([s, ids]) => ids.forEach(i => { const k = c.indices[i]; k.pour = (k.pour || []).filter(x => x !== s).concat(s); }));
  Object.entries(disc).forEach(([s, ids]) => ids.forEach(i => { const k = c.indices[i]; k.disculpe = (k.disculpe || []).concat(s); }));
})(CASES[CASES.length - 1]);
