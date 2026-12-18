/* =========================================================
   AFFAIRE 4 — Le Phare de Kermor  (★★★★ — l'affaire finale)
   Un gardien « mort », un cadavre sans visage, une île coupée du monde.
   ========================================================= */
window.CASES = window.CASES || [];
CASES.push({
  id: 'phare', num: 4, titre: 'Le Phare de Kermor', sous: 'Ce que la tempête a laissé sur les rochers',
  difficulte: 4, duree: '80–110 min', xp: 450, ico: '🗼', dossier: 'N° 61-D', lieuTxt: 'Île de Kermor, Finistère', date: 'Lendemain de la tempête du 9 janvier',
  accroche: "Un gardien de phare brisé au pied de la falaise, reconnu par sa propre femme. Une île isolée, un navire pillé, et un mort qui n'est peut-être pas celui qu'on croit.",
  victime: { nom: 'Gaspard Le Goff', age: 55, profession: 'Gardien-chef du phare de Kermor', cause: 'Chute de la falaise (à confirmer)', heure: 'nuit du 9 au 10 janvier',
    look: { skin: '#c9a183', hair: '#7a7a7a', style: 'short', beard: 'full', glasses: false, clothes: '#22313f', collar: 'uniform', hat: '#17232e', extra: null, bg: '#2f3d4a' } },
  briefing: `<p>Inspecteur, la mer s'est enfin calmée et le canot vous dépose sur <b>Kermor</b>, un caillou battu par les vents au large du Finistère, coupé du continent depuis deux jours par la tempête du 9 janvier.</p>
  <p>Le gardien-chef du phare, <b>Gaspard Le Goff</b>, 55 ans, a été retrouvé à l'aube au pied de la falaise, le visage emporté par les rochers. Sa femme l'a reconnu à son uniforme, à sa bague et à sa montre à gousset. Le médecin de l'île a signé le permis d'inhumer. <b>L'enterrement a lieu demain, à l'aube.</b></p>
  <p>Chute accidentelle, suicide, crime ? La préfecture maritime n'est pas convaincue : six semaines plus tôt, le cargo <b>« Aurore »</b>, assuré à prix d'or, s'est jeté sur les récifs de Kermor une nuit où la lampe du phare était en « panne ». Vous avez jusqu'à l'aube pour comprendre.</p>
  <p class="tip">💡 <b>Affaire de niveau maximal :</b> les apparences mentent, certaines pièces s'ouvrent par une énigme, et une seule déduction peut tout renverser. Regardez les mains, les dates, les heures de marée… et ne croyez personne sur parole.</p>`,
  depart: ['rapport_canot'],

  lieux: [
    { id: 'falaise', nom: 'Le plateau de la falaise', deco: 'falaise', map: [3, 3, 30, 24],
      desc: "Une lande rase balayée par le vent, et le vide au bout. C'est ici, au pied de la Falaise du Diable, que l'on a retrouvé le corps. La pluie a lavé presque tout, mais pas tout.",
      objets: [
        { clue: 'traine', x: 24, y: 76, ico: '👣', label: "Herbe couchée, garde-corps" },
        { clue: 'sang_plateau', x: 52, y: 68, ico: '🩸', label: 'Tache sur la dalle' },
        { clue: 'lunettes', x: 80, y: 84, ico: '👓', label: "Éclat de verre dans les rochers" }
      ] },
    { id: 'lampe', nom: 'La salle des lampes', deco: 'phare_lampe', map: [36, 3, 30, 24],
      desc: "Tout en haut de la tour, sous la lentille de Fresnel. Cuivre, huile, odeur de métal chaud. C'est ici que Gaspard passait ses nuits, et que la lumière de Kermor se décide.",
      objets: [
        { clue: 'journal_feu', x: 20, y: 62, ico: '📖', label: 'Registre du feu' },
        { clue: 'cle_molette', x: 50, y: 76, ico: '🔧', label: 'Outils du pupitre' },
        { clue: 'feuille_signaux', x: 78, y: 55, ico: '📟', label: 'Pupitre de signaux' }
      ] },
    { id: 'logis', nom: 'Le logis des gardiens', deco: 'logis', map: [69, 3, 28, 24],
      desc: "Deux pièces froides au pied du phare. Un poêle, des filets de pêche, un poste de TSF dans un coin, et la douleur contenue de la veuve qui range ses affaires.",
      objets: [
        { clue: 'table_marees', x: 18, y: 38, ico: '🌊', label: 'Table des marées' },
        { clue: 'photo_gaspard', x: 46, y: 28, ico: '🖼️', label: 'Portrait encadré' },
        { clue: 'tsf_cahier', x: 76, y: 60, ico: '📻', label: 'Poste de TSF' }
      ] },
    { id: 'chapelle', nom: 'La chapelle Saint-Gildas', deco: 'generic', map: [3, 31, 30, 24],
      desc: "Une chapelle de granit, humide, éclairée de cierges. Le corps du gardien repose sur deux tréteaux, sous un drap blanc. Le père Anselme veille.",
      objets: [
        { clue: 'corps_mains', x: 22, y: 68, ico: '🤚', label: 'Mains du défunt' },
        { clue: 'corps_bras', x: 44, y: 68, ico: '💪', label: 'Avant-bras gauche', req: ['fichier_gaspard'] },
        { clue: 'corps_dents', x: 66, y: 68, ico: '🦷', label: 'Mâchoire' },
        { clue: 'cahier_veillee', x: 82, y: 30, ico: '📘', label: 'Cahier des veillées' }
      ] },
    { id: 'dispensaire', nom: 'Le dispensaire du Dr Corre', deco: 'bureau', map: [36, 31, 30, 24],
      desc: "Une maison basse qui sent l'éther et le tabac froid. Le médecin y reçoit, y soigne, y dort. Une chambre d'ami donne sur le couloir : elle a été occupée récemment.",
      objets: [
        { clue: 'valise_peyrot', x: 24, y: 66, ico: '🧳', label: "Valise dans la chambre d'ami" },
        { clue: 'fichier_gaspard', x: 54, y: 44, ico: '🗄️', label: 'Fichier des habitants', req: ['met:corre'] },
        { clue: 'carnet_visites', x: 78, y: 62, ico: '📓', label: 'Carnet de visites' }
      ] },
    { id: 'citerne', nom: 'La vieille citerne', deco: 'citerne', map: [69, 31, 28, 24], req: ['ev:revelation', 'ok:table_marees'],
      desc: "Sous les ruines de l'ancien fort, une citerne voûtée que la mer ne laisse approcher qu'à marée basse. L'air y est froid et mouillé. Quelqu'un est venu ici avant vous, et vit peut-être encore sous cette voûte.",
      objets: [
        { clue: 'cache_gaspard', x: 26, y: 70, ico: '🛏️', label: 'Couche de fortune' },
        { clue: 'cadenas_citerne', x: 66, y: 56, ico: '🔒', label: 'Porte de fer cadenassée' }
      ] }
  ],

  indices: {
    rapport_canot: { type: 'document', ico: '📋', titre: 'Rapport du patron du canot', stamp: 'CONFIDENTIEL', heure: '06:30', heureTxt: 'Le père Anselme découvre le corps',
      txt: `<p><b>Hervé Tanguy, patron du canot de sauvetage, au commissariat de Quimper.</b></p>
      <p>Île de Kermor, 10 janvier, 15 h 10. Mer enfin praticable. <b>Gaspard Le Goff</b>, 55 ans, gardien-chef du phare, a été trouvé mort à <b>6 h 30</b> par le père Anselme, au pied de la Falaise du Diable. Visage méconnaissable (rochers). Identifié par son épouse Yvonne à <b>l'uniforme, l'alliance et la montre à gousset</b>. Le Dr Corre a délivré le permis d'inhumer à 8 h 40. Inhumation prévue demain, à l'aube.</p>
      <p>L'île est coupée du continent depuis la soirée du 8 : aucun bateau n'est sorti ni entré pendant la tempête. Personne n'a quitté Kermor depuis.</p>
      <p><b>Rappel :</b> dans la nuit du 27 au 28 décembre, le cargo <i>Aurore</i> s'est jeté sur les Roches de Kermor. Le second du navire a noté l'heure du choc : <b>2 h 15</b>. Le gardien avait déclaré une panne du mécanisme de rotation de la lampe, de 2 h 10 à 2 h 16. Le navire transportait des lingots et des tableaux. On n'a rien retrouvé de la cargaison.</p>` },

    /* ----- Le plateau ----- */
    traine: { type: 'objet', ico: '👣', titre: 'Sillons dans l\'herbe', pour: [],
      txt: `<p>Le garde-corps de fer qui borde le vide est <b>intact</b> et haut de 1,10 m : on ne tombe pas de là par maladresse. Dans l'herbe, deux <b>sillons de talons</b> sur une vingtaine de mètres, du chemin du phare jusqu'au bord. Des empreintes de bottes <b>pointure 44</b>, très enfoncées, d'un homme qui tire un poids.</p><p class="note">Le corps n'a pas chuté : quelqu'un l'a traîné puis jeté par-dessus.</p>` },
    sang_plateau: { type: 'objet', ico: '🩸', titre: 'Tache sur la dalle',
      txt: `<p>À trente mètres du bord, sur une dalle plate, une tache brunâtre que la pluie n'a pas totalement lavée, avec quelques cheveux collés. Ce n'est pas là que l'on retrouve le corps : c'est là que <b>le sang a coulé</b>.</p>`,
      lab: { gives: ['labo_sang'] } },
    labo_sang: { type: 'analyse', ico: '🧪', titre: 'Analyse du sang de la dalle', stamp: 'LABORATOIRE',
      txt: `<p><b>Sang humain, groupe A.</b> Coagulation nette : la victime a saigné <b>avant</b> la chute, d'un coup violent à la tempe. Dans la plaie, des particules de <b>graisse minérale et de laiton</b>, comme on en trouve sur un outil de lampiste.</p><p class="note">Le crâne a été fracassé par un outil lourd, puis le corps a été jeté.</p>` },
    lunettes: { type: 'objet', ico: '👓', titre: 'Lunettes cassées', pour: [],
      txt: `<p>Entre deux rochers, à quarante mètres du corps : des <b>lunettes de myope</b> à monture d'écaille, un verre éclaté, la branche rafistolée au fil de cuivre. Des verres très épais (forte myopie).</p><p class="note">Un homme qui lit les cadrans et les cartes marines toute sa vie… Et pourtant aucune lunette sur le corps.</p>` },

    /* ----- La salle des lampes ----- */
    journal_feu: { type: 'document', ico: '📖', titre: 'Registre du feu', stamp: 'PIÈCE À CONVICTION',
      txt: `<p>Le grand registre relié de toile : une ligne par heure, à l'encre noire, la même écriture penchée, le <b>7 barré</b> du gardien.</p>
      <p><b>28 déc.</b> (page recopiée, encre plus récente, <i>talon d'une page arrachée visible</i>) — « 02 h 10 mécanisme de rotation arrêté. 02 h 16 remis en marche. Rien à signaler. »</p>
      <p><b>9 janv.</b> — « 20 h 00 montée à la lanterne. 21 h 30 feu en ordre, mer grosse. » Puis : « <b>22 h 15</b> vent tombe, feu en ordre. <b>01 h 00</b> feu en ordre. <b>04 h 00</b> feu en ordre. » Signé G.L.G. à chaque ligne.</p>
      <p class="note">Les lignes de 22 h 15, 1 h et 4 h sont de la main de Gaspard, <b>après l'heure où il serait mort</b>.</p>` },
    cle_molette: { type: 'objet', ico: '🔧', titre: 'Grosse clé à molette', pour: ['yvonne'],
      txt: `<p>Une clé à molette d'acier de quarante-cinq centimètres, rangée au crochet du pupitre. La mâchoire est <b>trop propre</b>, comme lavée à la hâte. Dans la denture : <b>une mèche de cheveux châtains</b>, collée par un reste brunâtre.</p>`,
      lab: { gives: ['labo_cle'] } },
    labo_cle: { type: 'analyse', ico: '🧪', titre: 'Analyse de la clé à molette', stamp: 'LABORATOIRE',
      txt: `<p><b>Sang humain, groupe A</b>, identique à celui de la dalle du plateau. Cheveux châtains, finement coupés, <b>non gris</b> : ils ne sont pas ceux d'un homme de cinquante-cinq ans aux tempes blanches.</p><p class="note">L'arme du crime est dans la salle des lampes. Reste à savoir qui y avait accès.</p>` },
    feuille_signaux: { type: 'document', ico: '📟', titre: 'Pupitre de signaux (code Morse)', stamp: 'À DÉCHIFFRER',
      txt: `<p>Une plaque de laiton rappelle le code Morse. En dessous, une bande de papier couverte de points et de traits, notée par Gaspard : <i>« Reçu du large, nuit du 27 au 28, 01 h 50, répondu par éclats. »</i></p>
      <p><b>-- --- .-. ...- .- -.</b></p>
      <p class="note">Code : A .-  B -...  C -.-.  D -..  E .  F ..-.  G --.  H ....  I ..  J .---  K -.-  L .-..  M --  N -.  O ---  P .--.  Q --.-  R .-.  S ...  T -  U ..-  V ...-  W .--  X -..-  Y -.--  Z --..</p>`,
      puzzle: { type: 'mot', answer: 'MORVAN', hint: 'Chaque groupe est une lettre : le point est un éclat bref, le trait un éclat long. Utilisez la table de la plaque.', okMsg: 'Signal déchiffré !', gives: ['signal_morvan'] },
      txtOk: `<p>Une seule signature, répétée en morse par un navire qui s'annonce au phare : <b>MORVAN</b>.</p>` },
    signal_morvan: { type: 'document', ico: '💡', titre: 'Le signal « MORVAN »', stamp: 'À RECOUPER', pour: ['morvan'],
      txt: `<p>La nuit où l'<i>Aurore</i> s'est échouée, à 1 h 50, un bateau a échangé des éclats avec la lanterne du phare, et s'est <b>identifié par son nom : MORVAN</b>. Vingt minutes plus tard, le feu faisait sa « panne ».</p><p class="note">Le patron Yann Morvan a-t-il, cette nuit-là, répondu à autre chose qu'à un appel de détresse ?</p>` },

    /* ----- Le logis ----- */
    table_marees: { type: 'document', ico: '🌊', titre: 'Table des marées de Kermor', stamp: 'ÉNIGME',
      txt: `<p>Un tableau cloué au mur, mois de décembre-janvier, pointe nord de l'île. Quelques jours seulement sont annotés au crayon :</p>
      <p><b>28 déc.</b> PM 02 h 41 — BM 08 h 55 — PM 15 h 09 — BM 21 h 20<br>
      <b>9 janv.</b> PM 03 h 47 — BM 10 h 28 — PM 16 h 02 — BM 22 h 55<br>
      <b>10 janv.</b> PM 04 h 59 — BM 10 h 53 — PM 17 h 11 — <u>BM 23 h 18</u></p>
      <p><i>Au crayon rouge, en marge, de l'écriture de Gaspard : « Grève sèche deux heures autour de la basse mer, de nuit seulement. Pas avant ni après. »</i></p>`,
      puzzle: { type: 'code', len: 4, answer: '2318', hint: "À quelle heure tombe la prochaine basse mer, cette nuit (10 janvier) ? Composez-la sur quatre chiffres (HHMM).", okMsg: 'La marée de cette nuit est notée.', facts: ['maree_ok'] },
      txtOk: `<p>La grève de la côte ouest, jusqu'au fort, ne sera praticable <b>qu'autour de 23 h 18</b> cette nuit. Tout ce qui se cache à la vieille citerne ne peut être atteint — ou quitté — qu'à cette heure-là.</p>` },
    photo_gaspard: { type: 'photo', ico: '🖼️', titre: 'Portrait de Gaspard Le Goff', photo: { ico: '🧑‍✈️', cap: 'Gaspard et Yvonne Le Goff, devant le logis — 1938' }, disculpe: [],
      txt: `<p>Un homme taillé en chêne, large d'épaules, <b>sans lunettes</b>, des mains de lutteur. Chemise aux manches retroussées : à l'<b>avant-bras gauche, une cicatrice en croix</b>. À l'annulaire gauche, une <b>alliance épaisse qui a creusé un sillon</b> dans la chair : il ne l'a jamais ôtée.</p>` },
    tsf_cahier: { type: 'message', ico: '📻', titre: 'Cahier du poste de TSF', heure: '22:20', heureTxt: 'Message du phare vers la Sainte-Anne',
      txt: `<p>Le cahier où l'on consigne les échanges du poste de TSF du phare. Les messages de la période (la colonne « opérateur » porte à chaque fois les initiales <b>G.L.G.</b>, sauf une fois) :</p>`,
      sms: [
        { who: 'La Boréale (Brest)', msgs: [['in', '09:10', '[3 janv.] Expert L. Peyrot arrive Kermor le 6 pour enquête Aurore. Ouvrez-lui registres et feu.'], ['out', '09:40', '[3 janv.] Bien reçu. G.L.G.']] },
        { who: 'Sainte-Anne (Morvan)', msgs: [['in', '17:40', '[9 janv.] Le Parisien fouine du côté du fort. Que fait-on ?'], ['out', '18:05', '[9 janv.] Rien. Je m\'en occupe. Garde le bateau prêt dès que la mer tombe. G.L.G.'], ['out', '22:20', '[9 janv.] Affaire réglée. Reste au large. Je te ferai signe. G.L.G.'], ['in', '22:26', '[9 janv.] Reçu. J\'attends. M.']] },
        { who: 'L. Kerjean (Courrier de l\'Ouest)', msgs: [['out', '21:35', '[9 janv.] Île coupée du monde. Gardien muet. Photos suivront. — opératrice : Y. Le Goff']] }
      ], pour: ['morvan'] },

    /* ----- La chapelle ----- */
    corps_mains: { type: 'objet', ico: '🤚', titre: 'Les mains du défunt', pour: [],
      txt: `<p>Des mains blanches, des ongles soignés, <b>aucune callosité</b>, aucune brûlure de lampe, aucune de ces cicatrices de câble qu'un gardien se fait en trente ans. À l'annulaire gauche, l'<b>alliance</b> : beaucoup trop étroite, <b>enfoncée de force</b>. La peau dessous est intacte, sans sillon ni pâleur : la bague n'a jamais été portée à ce doigt.</p><p class="note">Le menton est rasé de près. Le portrait du gardien montre une barbe fournie.</p>` },
    corps_bras: { type: 'objet', ico: '💪', titre: 'Avant-bras gauche du défunt',
      txt: `<p>Vous retroussez la manche. La peau de l'avant-bras gauche est <b>lisse, sans aucune cicatrice</b>. La fiche du Dr Corre mentionne pourtant une cicatrice en croix, vieille morsure de câble, <b>chez Gaspard Le Goff</b>.</p>` },
    corps_dents: { type: 'objet', ico: '🦷', titre: 'Mâchoire du défunt',
      txt: `<p>La mâchoire est fracassée à gauche, mais le côté droit est conservé : un <b>bridge de trois dents</b>, or et porcelaine, un travail de cabinet de ville, étranger à l'île.</p>`,
      lab: { gives: ['labo_dents'] } },
    labo_dents: { type: 'analyse', ico: '🧪', titre: 'Analyse du bridge dentaire', stamp: 'LABORATOIRE',
      txt: `<p>Bridge or et porcelaine, poinçon d'un chirurgien-dentiste de <b>Paris</b>. Sa pose ne date pas de l'île : le porteur est un <b>citadin de 45 à 50 ans</b>. Le scellement a été <b>refait récemment</b> (colle fraîche, quelques jours).</p>` },
    cahier_veillee: { type: 'document', ico: '📘', titre: 'Cahier des veillées de la chapelle', disculpe: ['anselme'], heure: '20:30', heureTxt: 'Veillée de prière à la chapelle',
      txt: `<p>« <b>9 janvier — veillée de prière pour les marins, de 20 h 30 à 23 h</b>, bougies seules, le vent a éteint les lampes. » Sept signatures : Rozenn Kerhoas, veuve Quéméner, Hervé Tanguy (patron du canot), Jos Bihan, Marie Tanguy… et la signature du père Anselme à chaque page, <b>jusqu'à la clôture à 23 h</b>.</p>` },

    /* ----- Le dispensaire ----- */
    valise_peyrot: { type: 'objet', ico: '🧳', titre: "Valise de l'expert Peyrot", pour: ['corre'],
      txt: `<p>Une valise de cuir fauve dans la chambre d'ami du dispensaire : costume de ville, rasoir, un <b>étui à lunettes vide</b>. Au crochet de la porte, la place d'un vêtement, vide : <i>« le ciré jaune de M. Peyrot »</i> (l'étiquette cousue au portemanteau).</p>
      <p>Dans la poche intérieure, un <b>carnet noir</b>. <i>6/1 arrivé par le bateau de Morvan. 7/1 dents, Corre (bridge descellé). 8/1 Gaspard évasif ; le registre du feu : page du 28 recopiée, encre trop fraîche. Porte neuve et cadenas récent à l'ancien fort. <b>9/1 — ce soir, 20 h, phare, seul avec G. : je lui dis que je sais.</b></i></p>
      <p>Au fond, une enveloppe : un <b>télégramme chiffré</b> de sa compagnie.</p>`, gives: ['telegramme_boreale'] },
    telegramme_boreale: { type: 'document', ico: '✉️', titre: 'Télégramme chiffré de La Boréale', stamp: 'À DÉCHIFFRER',
      txt: `<p>Un télégramme reçu à Brest, retransmis à l'expert avant son départ. Le texte est <b>chiffré par décalage de lettres</b> (code de César) :</p>`,
      puzzle: { type: 'caesar', cipher: 'UJDWTY WJHJQ UWJXZRJ XZW PJWRTW XZWAJNQQJE QJ LTKK JY RTWAFS XTDJE INXHWJY', shift: 5, clair: 'PEYROT RECEL PRESUME SUR KERMOR SURVEILLEZ LE GOFF ET MORVAN SOYEZ DISCRET',
        hint: "Faites tourner le décodeur jusqu'à obtenir du français lisible. Le premier mot est un nom propre.", okMsg: 'Télégramme déchiffré !' },
      txtOk: `<p>La compagnie soupçonnait un <b>recel</b> sur l'île et désignait nommément <b>Le Goff</b> (le gardien) et <b>Morvan</b> (le patron de pêche) à la surveillance de son expert.</p>` },
    fichier_gaspard: { type: 'document', ico: '🗄️', titre: 'Fiche médicale de Gaspard Le Goff', stamp: 'SECRET MÉDICAL',
      txt: `<p><b>Le Goff Gaspard, né en 1895.</b> 1,78 m, 84 kg. <b>Groupe sanguin O.</b> Vue : 10/10, <b>jamais de lunettes</b>. Dentition naturelle, aucun appareil. <b>Cicatrice en croix à l'avant-bras gauche</b> (morsure de câble, 1932). Alliance portée en permanence, sillon marqué à l'annulaire gauche.</p><p class="note">Seule la mention « groupe O » est de la main du Dr Corre, qui l'a notée en 1940 lors d'une transfusion.</p>` },
    carnet_visites: { type: 'document', ico: '📓', titre: 'Carnet de visites du Dr Corre', disculpe: ['corre'], heure: '23:50', heureTxt: 'Naissance à la ferme de Ménez',
      txt: `<p>Le carnet du médecin, à la date du 9 janvier : « 19 h 50 appelé en urgence, <b>ferme de Ménez</b>, Marie Le Bras, siège. <b>Départ du dispensaire 20 h 30.</b> Nuit de tempête. <b>Naissance à 23 h 50</b> (garçon, 3,1 kg). Retour à 1 h 10. » Le fermier a signé en bas de page.</p>` },

    /* ----- La citerne ----- */
    cache_gaspard: { type: 'objet', ico: '🛏️', titre: 'La cachette de la citerne', pour: ['gaspard'],
      txt: `<p>Une litière de paille, deux couvertures du logis, un thermos encore tiède, des bougies neuves. Sur une planche : un <b>panier d'osier</b> brodé <i>« Y.L.G. »</i>, vide, et <b>un ciré jaune mouillé monogrammé « L.P. »</b>. Quelqu'un vit ici depuis une nuit et demie. Le passage, à pied sec, n'est possible qu'à marée basse.</p>` },
    cadenas_citerne: { type: 'objet', ico: '🔒', titre: 'Porte de fer cadenassée', stamp: 'ÉNIGME',
      txt: `<p>Au fond de la citerne, une porte de fer neuve. Un cadenas à code à <b>quatre chiffres</b>. Gaspard n'oubliait jamais la minute exacte où l'<i>Aurore</i> avait touché les rochers…</p>`,
      puzzle: { type: 'code', len: 4, answer: '0215', hint: "L'heure du choc de l'Aurore figure dans le rapport du patron du canot (HHMM).", okMsg: 'Le cadenas cède.', gives: ['butin'] },
      txtOk: `<p>Derrière la porte : une salle ronde. Le trésor de l'<i>Aurore</i>.</p>` },
    butin: { type: 'document', ico: '💰', titre: "Le butin de l'Aurore", stamp: 'PIÈCE À CONVICTION',
      txt: `<p><b>Soixante-deux lingots d'or</b> marqués « Banque de l'Union Maritime », <b>neuf tableaux roulés</b> dans des toiles cirées, des caisses de cigares. Un petit registre de comptes, de l'écriture de Gaspard : <i>« Parts : G.L.G. 50 % — Y.M. 40 % — caisse commune 10 %. À partager à l'été, quand l'enquête sera close. »</i></p><p class="note">Le naufrage de l'<i>Aurore</i> n'était pas un accident.</p>` },

    /* ----- Témoignages et pièces obtenues en interrogatoire ----- */
    t_yvonne: { type: 'temoignage', ico: '🗣️', titre: "Déclaration d'Yvonne Le Goff", heure: '20:00', heureTxt: 'Gaspard monte à la lanterne',
      txt: `<p><i>« Je l'ai reconnu à sa bague, à sa montre, à sa vareuse. Son visage… je n'ai pas pu regarder. Gaspard est monté à la lanterne à 20 heures, comme chaque soir de tempête. Vers 21 h 30 j'ai prêté la radio à la demoiselle de la presse, puis je me suis couchée. Je n'ai rien entendu. »</i></p>` },
    t_corre_depart: { type: 'temoignage', ico: '🗣️', titre: 'Dr Corre : « l\'expert est reparti le 8 »',
      txt: `<p>Le Dr Corre affirme que son pensionnaire, <b>l'expert Peyrot</b>, a quitté l'île par le bateau du 8, avant la tempête. Yvonne Le Goff dit la même chose.</p>` },
    t_morvan_nuit: { type: 'temoignage', ico: '🗣️', titre: 'Déclaration du patron Morvan', heure: '21:00', heureTxt: 'Morvan prétend être à quai',
      txt: `<p><i>« J'étais à quai toute la nuit, à ravauder mes filets dans la cale nord. Ma radio est en panne depuis décembre. Et je n'ai jamais embarqué personne depuis le 6 : la mer était fermée dès le 8. »</i></p>` },
    t_anselme_corps: { type: 'temoignage', ico: '🗣️', titre: "Père Anselme : la découverte du corps", heure: '06:30',
      heureTxt: 'Anselme trouve le corps',
      txt: `<p>« Je faisais ma ronde avant les laudes. Je l'ai couvert de mon manteau. J'ai remarqué ses mains en les joignant : <b>blanches comme celles d'un clerc</b>. Je me suis dit : voilà de drôles de mains pour un homme qui a manié des cordages trente ans. »</p>` },
    t_anselme_vu: { type: 'temoignage', ico: '👁️', titre: 'Père Anselme : ce qu\'il a vu cette nuit-là', heure: '19:45', heureTxt: 'La Sainte-Anne appareille, feux éteints',
      txt: `<p><i>« Le Sainte-Anne a quitté la cale à <b>19 h 45</b>, tous feux éteints, malgré la mer. Je l'ai vu de la fenêtre du presbytère. Il est rentré à 5 h 20 au matin. Et vers minuit, depuis le porche de la chapelle, j'ai vu une <b>lanterne qui bougeait dans la vieille citerne</b>. J'ai cru à un fantôme. »</i></p>` },
    aveu_morvan: { type: 'temoignage', ico: '💥', titre: 'AVEUX de Yann Morvan', stamp: 'AVEUX', heure: '02:15', heureTxt: "Naufrage de l'Aurore",
      txt: `<p><i>« Oui. La nuit de l'<i>Aurore</i>, Gaspard m'a fait signe de la lanterne. Il a masqué le feu six minutes, le cargo s'est jeté sur les roches. J'ai récupéré les lingots et les tableaux à la barque, avant l'aube, et on les a cachés dans la citerne. Soixante-deux lingots. Mais Peyrot, je n'y ai pas touché ! Cette nuit-là, j'étais au large à attendre le signal. »</i></p>` },
    aveu_yvonne: { type: 'temoignage', ico: '💥', titre: "AVEUX d'Yvonne Le Goff", stamp: 'AVEUX',
      txt: `<p><i>« Assez. Gaspard est vivant. Il est revenu à 22 h 40, les mains en sang. Il m'a dit : "Il est tombé, aide-moi." Nous avons habillé le corps de son uniforme. Je ne pouvais pas regarder le visage. J'ai déclaré que c'était mon mari. Et chaque nuit je porte à manger à la citerne. Je l'aime, inspecteur. C'est mon seul crime. »</i></p>` },
    aveu_gaspard: { type: 'temoignage', ico: '💥', titre: 'AVEUX de Gaspard Le Goff', stamp: 'AVEUX', heure: '21:40', heureTxt: 'Peyrot assommé sur le plateau',
      txt: `<p><i>« C'est moi. Peyrot m'attendait sur la galerie avec ses calculs de lingots. Il disait qu'il irait à Brest au premier bateau. J'ai pris la clé à molette sur le pupitre. Un seul coup. Puis je l'ai habillé de mon uniforme, je lui ai enfoncé mon alliance, j'ai arrêté ma montre à 21 h 52 — l'heure où ma femme était à la radio avec la journaliste — et je l'ai fait passer par-dessus le garde-corps. Morvan devait m'embarquer cette nuit, à la marée basse. »</i></p>` },
    dossier_peyrot: { type: 'document', ico: '🗂️', titre: 'Dossier dentaire de Lucien Peyrot', stamp: 'SECRET MÉDICAL',
      txt: `<p><b>Peyrot Lucien, 47 ans, Paris.</b> Consultation du 7 janvier : bridge or-porcelaine de trois dents, <b>descellé, recollé</b>. <b>Forte myopie (−6), lunettes d'écaille.</b> Groupe sanguin <b>A</b> (carte de donneur). 1,72 m, 66 kg, cheveux châtains. Note du Dr Corre : <i>« Patient très poli. Dit enquêter sur l'Aurore. »</i></p>` },
    page_arrachee: { type: 'document', ico: '📜', titre: 'Feuillet arraché du registre du feu', stamp: 'PIÈCE À CONVICTION',
      txt: `<p>Une page du registre, roussie aux bords, sauvée du poêle. De l'écriture de Gaspard :</p>
      <p><i>« 27 déc. — 01 h 50 la Sainte-Anne signale : l'<i>Aurore</i> arrive dans la brume, cap sur le chenal. <b>02 h 05 cache posé sur la lanterne</b>, secteur sud-ouest masqué. 02 h 15 choc sur les Roches. 02 h 21 cache retiré. Dieu me pardonne. Y. attend à la barque. »</i></p>` },
    photo_galerie: { type: 'photo', ico: '📷', titre: 'Photo de la galerie du phare', heure: '20:52', heureTxt: 'Deux silhouettes sur la galerie',
      photo: { ico: '🗼', cap: '9 janvier, 20 h 52 — deux hommes sur la galerie' },
      txt: `<p>Un cliché pris de la lande, dans la dernière lumière du crépuscule. Sur la galerie, deux hommes : l'un en vareuse de gardien, l'autre en <b>ciré jaune</b>, qui gesticule. Au dos, de la main de Léna : <i>« 20 h 52, galerie. Les deux hommes se disputent. »</i></p>` }
  },

  suspects: [
    { id: 'yvonne', nom: 'Yvonne Le Goff', age: 52, role: 'La veuve du gardien', ini: 'YL', color: '#6f7a86', trust0: 1,
      look: { skin: '#e0b99b', hair: '#5b4a42', style: 'bun', beard: 'none', glasses: false, clothes: '#262a33', collar: 'knit', hat: null, extra: 'scarf', bg: '#3a4552' },
      bio: "Vingt-six ans de phare. Elle tient le logis, la TSF et les comptes. Elle a reconnu son mari sans une larme devant le gendarme, mais le père Anselme dit qu'elle n'a pas regardé le visage.",
      perso: ['Digne', 'Contenue', 'Protectrice'],
      intro: "Entrez, inspecteur. Essuyez vos bottes, mon mari tenait à son plancher. Il était toute ma vie.",
      defaut: "Je ne vois pas ce que cela vient faire dans le malheur d'une veuve.",
      refuse: { trust: "Vous n'avez pas mon amitié, inspecteur. Je ne vous dois pas mes souvenirs.", press: "Je n'ai plus rien à dire. Laissez une veuve à son deuil." },
      apaise: "Merci. Je m'assois… Votre question, inspecteur ?",
      topics: [
        { id: 'ident', q: 'Comment avez-vous reconnu votre mari ?', a: "À sa bague, à sa montre, à sa vareuse. Son visage… Vous l'avez vu. Je n'ai pas pu regarder. Je l'ai reconnu à ce qui restait de lui.", gives: ['t_yvonne'] },
        { id: 'soir', q: "Que s'est-il passé hier soir ?", a: "Gaspard est monté à la lanterne à 20 heures, comme chaque soir de tempête. Je suis restée au logis. Vers 21 h 30, j'ai laissé la demoiselle de la presse envoyer son télégramme sur la radio, puis je me suis couchée. Je n'ai rien entendu : le vent hurlait.", gives: ['t_yvonne'] },
        { id: 'expert', q: "Un étranger se trouvait-il sur l'île ?", a: "Monsieur Peyrot, de l'assurance ? Il est reparti par le bateau du 8, avant que la mer ne se ferme. Nous ne l'avons plus revu. Un homme poli, mais insistant." },
        { id: 'mari', q: 'Quel homme était Gaspard ?', a: "Un homme dur, silencieux, fidèle à sa lampe. Trente ans sans une nuit manquée. Il disait que le feu était sa seule religion.", aC: "Un homme dur, oui, mais qui rentrait toujours les mains froides et me les tendait sans un mot. C'était sa façon de me dire qu'il m'aimait." },
        { id: 'naufrage', q: "Que pensez-vous du naufrage de l'Aurore ?", a: "Une catastrophe. La nuit du 27 au 28, la brume, et une panne du mécanisme de rotation : six minutes. Mon mari ne s'en est jamais remis. Il n'a plus dormi." },
        { id: 'lumiere', q: "Qui a entretenu le feu cette nuit, après la mort de votre mari ?", req: ['journal_feu'], needTrust: 2, a: "Moi. Je suis montée à 22 h, puis à 1 h, puis à 4 h. Le feu ne doit jamais s'éteindre, même quand le gardien est mort." },
        { id: 'avenir', q: "Pourquoi tant de hâte à l'enterrer ?", needTrust: 3, a: "Gaspard disait : « Quand je partirai, qu'on me mette en terre sans fête. » Le docteur a dit qu'il n'y avait pas de raison d'attendre. Je n'ai plus la force de décider autre chose." }
      ],
      preuves: {
        corps_mains: { req: ['topic:yvonne:ident'], contradiction: true, press: 2, a: "Ses mains… Je ne les ai pas regardées. Une femme ne regarde pas ces choses-là, inspecteur. J'ai vu l'alliance. C'est suffisant, non ?" },
        corps_bras: { req: ['topic:yvonne:ident'], contradiction: true, press: 2, a: "Une cicatrice ? Il en avait tant. Le feu, les câbles… Je ne me souviens pas laquelle. Pourquoi me demandez-vous cela ?" },
        photo_galerie: { req: ['topic:yvonne:expert'], contradiction: true, press: 2, a: "Cette petite fouineuse… Un homme en jaune. Ce n'est pas Peyrot. Peut-être un pêcheur venu abriter sa barque… Non, je ne sais pas." },
        valise_peyrot: { req: ['topic:yvonne:expert'], contradiction: true, press: 2, a: "Sa valise est restée chez le docteur ? Il l'aura oubliée dans sa hâte. Les messieurs de Paris sont distraits." },
        journal_feu: { req: ['topic:yvonne:lumiere'], contradiction: true, press: 2, a: "Ces lignes ? C'est mon écriture, voyons. Il m'a appris à tenir son registre. Après trente ans, on finit par se ressembler." },
        cle_molette: { press: 1, a: "La clé à molette ? Elle sert à la lanterne. Je l'ai nettoyée avant-hier : l'huile, c'est rebutant." },
        labo_cle: { press: 2, a: "Du sang ? Mon Dieu… Gaspard se coupait si souvent. Je n'ai rien lavé… je n'ai fait que ranger les outils." },
        photo_gaspard: { trust: 1, a: "Notre photo de mariage. Lui, si fier, et moi, si sotte. Faites attention, je vous prie." },
        tsf_cahier: { press: 1, a: "Les initiales G.L.G. ? Je signe pour lui depuis que ses doigts sont raides. C'est une habitude de ménage." }
      },
      secrets: [
        { id: 'doute', titre: 'Une confidence', trust: 4, req: ['topic:yvonne:ident'], a: "Depuis l'automne, Gaspard rentrait la nuit avec de l'argent que je ne lui connaissais pas. Je n'ai rien demandé. Une femme de gardien apprend à ne pas poser de questions." },
        { id: 'aveu', crack: true, titre: 'Elle craque !', press: 4, req: ['pas_gaspard', 'shown:yvonne:corps_mains'], a: "Assez ! Assez… Gaspard est vivant. Il est revenu à 22 h 40, les mains en sang, il m'a dit : « Il est tombé, aide-moi. » Nous avons habillé le corps de son uniforme. Je ne pouvais pas regarder le visage. J'ai déclaré que c'était lui. Et chaque nuit je porte à manger à la citerne. Je l'aime, inspecteur. C'est mon seul crime.", gives: ['aveu_yvonne'] },
      ] },

    { id: 'morvan', nom: 'Yann Morvan', age: 49, role: 'Patron de la Sainte-Anne', ini: 'YM', color: '#2f6d86', trust0: 1,
      look: { skin: '#c99a76', hair: '#2a2420', style: 'short', beard: 'full', glasses: false, clothes: '#243445', collar: 'knit', hat: '#1b2a38', extra: null, bg: '#35505e' },
      bio: "Patron-pêcheur, passeur du courrier et du docteur, contrebandier notoire que les douaniers tolèrent. Il connaît chaque récif de Kermor et chaque secret de ses habitants.",
      perso: ['Bourru', 'Rusé', 'Orgueilleux'],
      intro: "Morvan, patron de la Sainte-Anne. Si c'est pour des caisses de tabac, vous perdez votre temps, inspecteur.",
      defaut: "Je suis marin, pas clerc. Pour me piéger, apportez autre chose que ce bout de papier.",
      refuse: { trust: "Je ne cause pas aux képis qui me sourient pour mieux me serrer.", press: "Je ne dirai plus un mot sans mon avocat de Quimper." },
      topics: [
        { id: 'nuit', q: 'Où étiez-vous la nuit de la mort de Gaspard ?', a: "À quai, à ravauder mes filets dans la cale nord, jusqu'à l'aube. On ne sort pas par un temps pareil. Et je n'ai embarqué personne depuis le 6.", gives: ['t_morvan_nuit'] },
        { id: 'gaspard', q: 'Quels étaient vos rapports avec Gaspard ?', a: "Trente ans qu'on se connaît. Il m'insultait, je le ramenais du continent. On ne se faisait pas de cadeaux.", aC: "On s'est tiré d'affaire mille fois, lui et moi. Quand il était de mauvais poil, je lui laissais du cidre à la porte du logis." },
        { id: 'contrebande', q: 'On dit que vous faites de la contrebande.', a: "On dit beaucoup. Du cidre, du tabac, un peu de rhum : tout le monde y trouve son compte, y compris vos collègues des douanes. Je n'ai jamais fait de cadavres dans mon commerce." },
        { id: 'expert', q: "Avez-vous vu l'expert de l'assurance, Peyrot ?", a: "Le Parisien ? Je l'ai amené le 6. Il voulait aller partout : au phare, à la grève, au fort. Je ne l'ai pas revu depuis. Je n'ai pas pu l'embarquer le 8, la mer était déjà fermée.", gives: ['t_morvan_nuit'] },
        { id: 'aurore', q: "Que savez-vous du naufrage de l'Aurore ?", a: "J'ai ramené trois rescapés à la cale. Une mauvaise nuit. La lampe du phare avait une panne, paraît-il. Le Bon Dieu avait d'autres vues sur ce bateau." },
        { id: 'radio', q: 'Votre radio est-elle en état de marche ?', req: ['tsf_cahier'], needPress: 2, a: "Ma radio ? En panne depuis décembre, je vous l'ai dit. Demandez à qui vous voulez." },
        { id: 'botte', q: 'Quelle pointure chaussez-vous ?', req: ['traine'], a: "Du 44, comme la moitié des hommes de l'île, comme Gaspard, comme le docteur… Vous voulez inspecter mes bottes ? Elles sentent la morue.", aF: "Du 44, inspecteur. Comme mon père et comme Gaspard. Si vous cherchez un coupable par la pointure, cherchez parmi les cent hommes de l'île." }
      ],
      preuves: {
        tsf_cahier: { req: ['topic:morvan:radio'], contradiction: true, press: 2, a: "Une panne qui se répare toute seule… Écoutez, tout le monde bricole sa radio, sur une île. Ça ne prouve pas que j'y étais." },
        signal_morvan: { contradiction: true, press: 2, a: "MORVAN en morse… Quelqu'un se paie ma tête. N'importe quel gamin du port sait s'appeler par éclats." },
        butin: { contradiction: true, press: 3, a: "Où… où avez-vous trouvé ça ? (il serre les poings) Je n'ai jamais vu cet endroit." },
        page_arrachee: { contradiction: true, press: 2, a: "« Y. attend à la barque. » Y comme Yann, Yves, Yvon… Il y a vingt Y sur cette île, inspecteur." },
        telegramme_boreale: { press: 2, a: "Des types en pardessus qui me soupçonnent de piller des navires… J'ai ramené trois rescapés ! Qui vous dit que je ne les ai pas sauvés pour rien ?" },
        valise_peyrot: { trust: 0, a: "Sa valise chez Corre ? Alors il n'a pas quitté l'île… ni embarqué sur mon bateau. Je ne comprends pas." },
        photo_galerie: { press: 1, a: "Deux silhouettes ? Je ne suis pas sur l'île à cette heure-là. Je vous l'ai dit, j'étais à quai." },
        cle_molette: { a: "Je n'ai pas mis les pieds dans la salle des lampes depuis dix ans. Gaspard n'aimait pas les visiteurs." },
        labo_cle: { press: 1, a: "Du sang sur une clé de lampiste. Ça ne m'étonne pas : c'est un métier qui blesse." }
      },
      secrets: [
        { id: 'mer', titre: "Il parle de sa nuit", press: 3, req: ['topic:morvan:nuit', 'shown:morvan:tsf_cahier'], facts: ['morvan_en_mer'], a: "D'accord, d'accord. Pas à quai : j'ai appareillé à 19 h 45, rentré à 5 h 20. Un transbordement de tabac anglais, au large. Rien d'autre. Si je l'avais dit, vous auriez cru à un meurtre." },
        { id: 'pillage', crack: true, titre: 'Il craque !', press: 4, req: ['secret:morvan:mer', 'shown:morvan:signal_morvan'], a: "Ça suffit… Oui. La nuit de l'Aurore, Gaspard m'a fait signe de la lanterne. Il a masqué le feu six minutes. J'ai récupéré les lingots et les tableaux à la barque, avant l'aube, et on les a cachés à la citerne. Mais Peyrot, je n'y ai pas touché ! Cette nuit-là, j'étais au large.", gives: ['aveu_morvan'] },
        { id: 'vivant', titre: 'Il se confie', press: 3, req: ['ev:revelation', 'secret:morvan:pillage'], facts: ['morvan_evasion'], a: "Puisque vous savez… Il est vivant. Gaspard doit m'attendre à la citerne ce soir. À la basse mer de 23 h 18, je viens le chercher avec la Sainte-Anne. Il m'a dit que l'expert était tombé tout seul. J'ai voulu le croire." }
      ] },

    { id: 'lena', nom: 'Léna Kerjean', age: 26, role: 'Reporter-photographe', ini: 'LK', color: '#4f7a5f', trust0: 1,
      look: { skin: '#ecc7a8', hair: '#8c4a2a', style: 'bob', beard: 'none', glasses: false, clothes: '#4a6b5a', collar: 'knit', hat: null, extra: 'scarf', bg: '#4d4a3a' },
      bio: "Journaliste au Courrier de l'Ouest, arrivée pour couvrir le naufrage de l'Aurore, bloquée sur l'île par la tempête. Elle a fouillé partout et photographié tout ce qui bougeait.",
      perso: ['Vive', 'Indiscrète', 'Tenace'],
      intro: "Léna Kerjean, Le Courrier de l'Ouest. Oui, je suis l'étrangère qui fourre son nez partout. Non, je n'ai tué personne.",
      defaut: "Ça ne me dit rien. Vous avez l'air de chercher un coupable sur le dos de la presse.",
      refuse: { trust: "Pourquoi vous confierais-je mes sources ? La presse n'aime pas les policiers qui froncent les sourcils.", press: "Vous n'aurez rien de plus : le secret des sources, ça existe." },
      apaise: "Merci. Je vous écoute, inspecteur.",
      topics: [
        { id: 'pourquoi', q: "Pourquoi êtes-vous sur l'île ?", a: "Pour l'Aurore. Un navire de quatre mille tonnes qui se jette sur des rochers connus, avec une lampe en panne pile à l'heure qu'il faut : ça ne sent pas la fatalité, ça sent le reportage." },
        { id: 'soir', q: 'Où étiez-vous la nuit du 9 janvier ?', a: "Sur la lande jusqu'à 21 h 15 avec mon boîtier, puis au logis : Mme Le Goff m'a laissé la radio pour mon article, de 21 h 30 à 21 h 50. Puis retour au presbytère, où le père Anselme m'héberge." },
        { id: 'peyrot', q: "Connaissiez-vous l'expert Peyrot ?", a: "Un homme poli, myope comme une taupe, qui comptait les lingots d'un navire que personne n'a vus. Il m'a dit le 8 qu'il « avait une piste » et qu'il me raconterait tout après la tempête. Il me semblait inquiet.", aC: "Lucien ? Il m'a offert un thé, le 8, au dispensaire. Myope comme une taupe, très pâle. Il avait peur : il m'a demandé si l'on pouvait vraiment disparaître sur une île." },
        { id: 'gardien', q: 'Que pensiez-vous de Gaspard ?', a: "Un homme qui ment bien et qui dort mal. Il regardait la mer comme on regarde sa dette." },
        { id: 'phare', q: 'Êtes-vous montée au phare ?', a: "Oui, avec la permission de Mme Le Goff. Gaspard m'a chassée la première fois : « Pas de bonnes femmes dans la lanterne. » C'était avant la tempête." },
        { id: 'photos', q: "Avez-vous pris des photos avant le drame ?", needTrust: 2, a: "J'ai pris quelques clichés au crépuscule, mais il faut que je vérifie la netteté. On verra plus tard." },
        { id: 'fouille', q: 'On dit que vous avez fouillé le phare.', req: ['cle_molette'], needPress: 2, a: "Fouillé est un grand mot… J'ai regardé. Un journaliste regarde. Peut-être aussi ramassé un papier qui traînait. Je ne dis pas lequel." }
      ],
      preuves: {
        tsf_cahier: { trust: 1, a: "Mon article de 21 h 35 ! Alors vous voyez : à l'heure où l'on dit que Gaspard est tombé, j'étais au logis, avec Mme Le Goff à côté de moi." },
        lunettes: { trust: 1, a: "Ces lunettes… Je les reconnais : verres très épais, branche au fil de cuivre. C'est la paire de Lucien, j'en mettrais ma main au feu." },
        corps_mains: { trust: 1, a: "J'ai photographié Gaspard à la lampe, le 8 : des mains comme des pelles. Celles-là sont des mains de scribe. Ce n'est pas lui." },
        journal_feu: { req: ['topic:lena:fouille'], press: 1, a: "Le registre… oui. J'ai vu le talon de la page arrachée. Qui arrache une page de son registre sinon pour cacher quelque chose ?" },
        telegramme_boreale: { trust: 2, a: "La compagnie le suspectait lui aussi. Donc le gardien… Dites-moi qu'on a trouvé la cargaison, inspecteur !" },
        signal_morvan: { trust: 1, a: "Du morse ! MORVAN… Voilà pourquoi la lampe a fait six minutes d'éclipse. Je le savais. Il me manquait la preuve." },
        valise_peyrot: { trust: 1, a: "Sa valise chez le docteur. Il n'a donc jamais pris le bateau du 8, dont tout le monde parle…" }
      },
      secrets: [
        { id: 'photo_trust', titre: 'Elle montre son cliché', trust: 3, req: ['topic:lena:photos'], a: "Très bien. Je vous montre. Le 9, 20 h 52, la dernière lumière du jour : deux hommes sur la galerie du phare. Le gardien, et un homme en ciré jaune. Je l'ai gardée pour moi : c'était mon scoop. Et je ne voulais pas expliquer ce que je faisais sur le plateau.", gives: ['photo_galerie'] },
        { id: 'page_trust', titre: 'Elle avoue le feuillet', trust: 4, req: ['topic:lena:fouille'], a: "J'étais montée au phare le 10 à l'aube, la porte du palier était ouverte. J'ai fouillé le poêle. J'ai trouvé un feuillet à moitié brûlé, de l'écriture du gardien. Je l'avais gardé en lieu sûr. Le voilà.", gives: ['page_arrachee'] },
      ] },

    { id: 'anselme', nom: 'Père Anselme', age: 71, role: "Prêtre et ermite de l'île", ini: 'PA', color: '#7a6a4a', trust0: 2,
      look: { skin: '#d8b090', hair: '#e2e0d8', style: 'bald', beard: 'full', glasses: true, clothes: '#15151a', collar: 'suit', hat: null, extra: null, bg: '#4a4a3a' },
      bio: "Quarante ans de chapelle sur un rocher battu par les vents. Doux, fatigué, d'une discrétion absolue. Il a découvert le corps au petit matin, un peu plus tôt qu'il ne le dit.",
      perso: ['Doux', 'Discret', 'Lié par le secret'],
      intro: "Que la paix soit avec vous, inspecteur. Je sers cette chapelle depuis quarante ans. La tempête n'a jamais fait fuir mes brebis… ni mes secrets.",
      defaut: "Mon fils, je ne vois pas le rapport.",
      refuse: { trust: "Mon fils, je ne saurais en parler sans trahir la confiance de quelqu'un.", press: "Vous pouvez insister, la réponse ne changera pas : je me tais." },
      apaise: "Que Dieu vous garde, inspecteur. Parlez.",
      topics: [
        { id: 'trouve', q: 'Racontez-moi la découverte du corps.', a: "À 6 h 30, au pied de la falaise. Je faisais ma ronde avant les laudes. Je l'ai couvert de mon manteau et j'ai fait sonner la cloche. Les mains m'ont surpris : blanches comme celles d'un clerc.", gives: ['t_anselme_corps'] },
        { id: 'gaspard', q: 'Quel homme était Gaspard Le Goff ?', a: "Un homme qui ne venait jamais à la messe, fidèle à sa lampe et à sa colère. Nous étions fâchés : il ne voulait plus payer le cierge de la chapelle." },
        { id: 'nuit', q: 'Où étiez-vous cette nuit-là ?', a: "À la chapelle : une veillée de prière pour les marins, de 20 h 30 à 23 h, avec sept paroissiens. Puis au presbytère, jusqu'à l'aube." },
        { id: 'vu', q: "Avez-vous vu quelque chose d'étrange ?", needTrust: 2, a: "Deux choses. Le Sainte-Anne a quitté la cale à 19 h 45, tous feux éteints, malgré la mer, et il est rentré à 5 h 20. Et vers minuit, depuis le porche, j'ai vu une lanterne qui bougeait dans la vieille citerne. J'ai cru à un fantôme. J'ai prié.", gives: ['t_anselme_vu'] },
        { id: 'citerne', q: 'Que contient la vieille citerne ?', a: "Rien qu'un puits à sec depuis l'ancien fort. J'en ai la clef. Gaspard me l'a empruntée samedi, « pour mesurer l'eau de pluie ». Il ne me l'a pas rendue.", facts: ['anselme_cle'] },
        { id: 'veuve', q: 'Comment Yvonne a-t-elle réagi devant le corps ?', needTrust: 2, a: "Elle n'a pas pleuré. Elle n'a pas regardé le visage. Elle a posé la main sur la bague, comme on vérifie une serrure." },
        { id: 'confession', q: "Quelqu'un s'est-il confessé à vous cette nuit ?", needTrust: 3, a: "Mon fils, le secret de la confession est absolu. Je ne vous dirai ni oui ni non. Si je vous disais que j'ai prié toute la nuit pour deux âmes, ce serait déjà trop." }
      ],
      preuves: {
        cahier_veillee: { trust: 1, a: "Ma veillée ! Voyez : sept signatures, et la mienne de bout en bout. Je n'ai pas quitté la chapelle avant 23 h." },
        corps_mains: { trust: 1, a: "Ces mains-là… J'ai joint ces mains, inspecteur. Elles ne portaient pas la marque du travail. Je l'ai noté, et je n'ai osé le dire à personne." },
        lunettes: { trust: 0, a: "Des lunettes de myope ? Je n'ai vu personne en porter ici, sauf le docteur, et lui lit de loin." },
        cache_gaspard: { trust: 0, a: "Ainsi il était là… Dieu me pardonne : je suis passé tant de fois devant cette porte." },
        t_corre_depart: { a: "Un expert reparti le 8 ? Mon fils, le Sainte-Anne n'a pas bougé le 8." }
      },
      secrets: [
        { id: 'heure', titre: 'Une confidence', trust: 3, req: ['topic:anselme:trouve'], a: "Je vous ai dit 6 h 30. En vérité, j'ai quitté le presbytère à 5 h 15. On m'avait demandé un entretien, à l'écart, au pied du fort. Je ne dirai pas qui. Puis j'ai trouvé le corps en rentrant." },
        { id: 'sceau', titre: 'Le sceau du secret', trust: 4, req: ['topic:anselme:confession', 'pas_gaspard'], a: "Je ne trahirai rien. Mais un prêtre peut dire ceci : celui que vous cherchez au cimetière n'est pas celui que l'on pleure, et celui que l'on pleure n'est pas encore mort. Regardez ce que la marée cache, inspecteur." }
      ] },

    { id: 'corre', nom: 'Dr Maël Corre', age: 58, role: "Médecin de l'île", ini: 'MC', color: '#5a6f8a', trust0: 2,
      look: { skin: '#d7ad8a', hair: '#8a8a86', style: 'gray', beard: 'stache', glasses: true, clothes: '#3a3a42', collar: 'suit', hat: null, extra: 'bowtie', bg: '#4a5560' },
      bio: "Il a mis au monde cinquante enfants de Kermor et signé trop de certificats. Courtois, usé, il boit un peu. Son pensionnaire est « reparti » et il est mal à l'aise dès qu'on prononce le nom du mort.",
      perso: ['Courtois', 'Craintif', 'Rongé de remords'],
      intro: "Docteur Corre. J'ai délivré cinquante enfants sur cette île et signé trop de certificats. Celui-ci, je l'aurais voulu plus tard.",
      defaut: "Je ne vois pas, inspecteur. Je suis médecin, pas policier.",
      refuse: { trust: "Ma conscience est mon affaire, inspecteur. Revenez quand vous aurez appris à la ménager.", press: "Je n'ai plus rien à dire sans mon avocat." },
      apaise: "Merci… Un verre d'eau suffira. Posez votre question.",
      topics: [
        { id: 'corps', q: 'Qu\'avez-vous constaté sur le corps ?', a: "Chute d'une quinzaine de mètres, crâne éclaté, visage détruit, décès probable entre 21 h et minuit. Le froid de la nuit rend l'heure imprécise." },
        { id: 'permis', q: "Pourquoi avoir signé le permis d'inhumer si vite ?", a: "La mer était fermée, pas de légiste. Le corps était identifié par l'épouse, vêtu de l'uniforme, la bague au doigt. Et il y a la tradition : on enterre vite après une tempête.", aF: "La mer fermée, inspecteur, pas de légiste ! Une veuve en larmes, un uniforme, une bague. Que vouliez-vous que je fasse ?" },
        { id: 'hote', q: 'Aviez-vous un pensionnaire ?', a: "L'expert de l'assurance, M. Peyrot. Il est reparti le 8 par le bateau, avant la tempête. Il m'a laissé de quoi payer.", gives: ['t_corre_depart'] },
        { id: 'nuit', q: 'Où étiez-vous cette nuit-là ?', a: "À la ferme de Ménez : Marie Le Bras accouchait, un siège, une nuit infernale. Naissance à 23 h 50. Je suis rentré à 1 h 10." },
        { id: 'gaspard', q: 'Gaspard était-il votre patient ?', a: "Un colosse, taillé dans le chêne : 1,78 m, des mains comme des pelles, une cicatrice à l'avant-bras gauche. Jamais de lunettes. Il ne se plaignait de rien." },
        { id: 'yvonne', q: 'Comment Yvonne a-t-elle réagi ?', needTrust: 2, a: "Muette, raide. Elle m'a pris la main et m'a demandé de signer avant midi. « Il faut qu'on l'enterre, docteur. Pour sa paix. » J'ai signé." },
        { id: 'dents', q: 'Avez-vous examiné les dents du défunt ?', req: ['corps_dents'], needPress: 2, a: "La mâchoire était brisée… Je n'ai pas… (il se détourne) Je n'ai pas regardé. À quoi bon, avec ce visage ?" }
      ],
      preuves: {
        valise_peyrot: { req: ['topic:corre:hote'], contradiction: true, press: 2, a: "Sa valise… oui, il devait la reprendre. Il l'a laissée dans sa hâte… Je ne comprends pas, inspecteur. Je ne comprends pas." },
        labo_dents: { req: ['topic:corre:dents'], contradiction: true, press: 2, a: "Un pont or et porcelaine… (il pâlit) Je l'ai recollé moi-même, le 7. Mon Dieu." },
        corps_dents: { press: 1, a: "Un bridge… Beaucoup de gens en portent. Cela ne prouve rien." },
        lunettes: { req: ['topic:corre:hote'], contradiction: true, press: 2, a: "Cette monture… c'est celle de Peyrot, oui. Il n'aurait jamais quitté l'île sans ses lunettes, il ne voit rien à deux mètres." },
        corps_mains: { press: 1, a: "Ces mains… Elles ne sont pas celles d'un gardien. Je l'avais remarqué, vous savez. J'avais préféré ne pas y penser." },
        carnet_visites: { trust: 1, a: "Mon registre : la naissance de Ménez. Vous pouvez vérifier auprès du fermier." },
        telegramme_boreale: { trust: 1, a: "La compagnie le surveillait. Il ne m'en a jamais rien dit. Un homme prudent." },
        fichier_gaspard: { trust: 0, a: "Mon fichier, oui. Tout est noté : la cicatrice, le groupe. Je suis méticuleux, inspecteur." }
      },
      secrets: [
        { id: 'aveu_trust', titre: 'Une confession', trust: 4, req: ['topic:corre:hote'], a: "Je vais vous dire pourquoi j'ai menti. Peyrot n'est pas parti. Il a quitté ma maison le 9 à 19 h 45 pour aller au phare. Quand j'ai vu le corps, j'ai vu un pont brillant dans la mâchoire : je l'avais recollé moi-même le 7. J'ai compris. Et j'ai signé quand même. Parce qu'Yvonne me l'a demandé, parce que j'ai peur de Morvan, et de moi-même. Voici son dossier.", gives: ['dossier_peyrot'] },
        { id: 'aveu_press', crack: true, titre: 'Il craque !', press: 3, req: ['shown:corre:valise_peyrot'], a: "Assez ! Oui, j'ai menti. Peyrot n'a jamais pris ce bateau. Il est sorti pour le phare le 9 à 19 h 45. Et le corps que j'ai examiné porte son bridge. J'ai signé parce qu'Yvonne me l'a demandé, parce que j'ai peur. Voici son dossier.", gives: ['dossier_peyrot'] }
      ] },

    { id: 'gaspard', nom: 'Gaspard Le Goff', age: 55, role: 'Le gardien « mort »', ini: 'GL', color: '#2f4a64', trust0: 0, req: ['ev:revelation'],
      look: { skin: '#c9a183', hair: '#7a7a7a', style: 'short', beard: 'full', glasses: false, clothes: '#22313f', collar: 'uniform', hat: '#17232e', extra: null, bg: '#2f3d4a' },
      bio: "Gardien-chef de Kermor depuis vingt-sept ans, déclaré mort ce matin. Un colosse taciturne, que l'automatisation du phare menaçait de mettre à la retraite. Il se cache dans la vieille citerne.",
      perso: ['Taciturne', 'Acculé', 'Dangereux'],
      intro: "(Une voix rauque dans l'ombre.) Pas de lumière, inspecteur. J'ai assez vu de lumière pour une vie.",
      defaut: "Cela ne prouve rien. Je ne sais pas de quoi vous parlez.",
      refuse: { trust: "Je ne parle pas à ceux qui me regardent comme une bête.", press: "Je n'ai rien à vous dire. Pas maintenant." },
      apaise: "Vous êtes tenace. Posez votre question.",
      topics: [
        { id: 'qui', q: 'Vous êtes Gaspard Le Goff.', a: "Gaspard Le Goff est mort ce matin, au pied de la falaise. On l'enterre à l'aube. Demandez à sa veuve.", aF: "Je ne connais aucun Gaspard. Je suis un homme qui avait froid." },
        { id: 'nuit', q: "Que s'est-il passé sur la falaise ?", needPress: 2, a: "Un accident. L'homme a glissé. Je n'y étais pas.", aF: "Je n'y étais pas, je vous dis. Je n'étais nulle part. J'étais mort." },
        { id: 'peyrot', q: 'Qui était Lucien Peyrot ?', needPress: 2, a: "Un maudit curieux. Un petit Parisien en ciré jaune. Il comptait les vagues, les boulons, les lingots. Il a tout compris en quatre jours." },
        { id: 'aurore', q: "L'Aurore s'est-elle échouée par accident ?", needPress: 3, a: "Un navire n'a jamais d'accident sur mon feu. Vingt-sept ans à brûler du pétrole pour sauver ceux que la compagnie assurait à prix d'or. Le jour où on m'a parlé d'automatiser, j'ai compris que je n'avais plus rien." },
        { id: 'yvonne', q: 'Votre femme vous cache depuis ce matin ?', needTrust: 2, a: "Laissez-la. Elle a fait ce qu'une femme fait quand son mari lui dit « j'ai fait une bêtise, aide-moi ». Elle a obéi." },
        { id: 'morvan', q: 'Quand Morvan doit-il venir vous chercher ?', req: ['d_evasion'], needPress: 2, a: "À la marée basse… (il se reprend) Je n'ai pas dit ça." },
        { id: 'pourquoi', q: "Pourquoi l'avoir tué ?", needTrust: 3, a: "Il serait descendu à Brest. Il aurait tout pris : la maison, ma place, ma vie. Une nuit de tempête, la lampe, la clé dans ma main… Un geste." }
      ],
      preuves: {
        labo_cle: { contradiction: true, press: 2, a: "Du sang sur un outil de lampiste ? Vous n'avez rien prouvé. Les gens se blessent." },
        labo_dents: { contradiction: true, press: 2, a: "Un bridge ? Le corps que j'ai poussé… (il s'arrête) Je n'ai rien poussé du tout." },
        cache_gaspard: { contradiction: true, press: 2, a: "On ne vit pas dans ce trou, inspecteur. On s'y cache de la police et du vent." },
        photo_galerie: { contradiction: true, press: 2, a: "Une photo ? La lumière était faible. Cela ne prouve rien du tout." },
        journal_feu: { contradiction: true, press: 2, a: "Mon registre ? Il est écrit de ma main, avant. Qui d'autre sait tenir ma plume ?" },
        page_arrachee: { contradiction: true, press: 2, a: "Ce papier… (il pâlit) Où l'avez-vous trouvé ?" },
        butin: { contradiction: true, press: 2, a: "Les lingots ne sont pas à moi. Ils sont à la mer, comme l'Aurore." },
        lunettes: { press: 1, a: "Des lunettes de myope. Je vois très bien, moi." },
        tsf_cahier: { press: 1, a: "La radio : j'écris ce que je veux sur mon cahier." },
        aveu_yvonne: { contradiction: true, press: 3, a: "Elle a parlé ? (long silence) Alors c'est fini." }
      },
      secrets: [
        { id: 'mobile', titre: 'Il se confie', trust: 3, req: ['topic:gaspard:qui'], facts: ['gaspard_mobile'], a: "Trente ans à entretenir ce phare, et on m'annonce qu'une machine allumera ma lampe. Je suis un homme qu'on remplace. Alors oui, la compagnie m'a croisé, et la tentation a été trop grande." },
        { id: 'aveu', crack: true, titre: 'Il craque !', press: 4, req: ['shown:gaspard:labo_cle'], a: "Ça suffit ! C'est moi. Peyrot m'attendait sur la galerie avec ses calculs de lingots. Il disait qu'il irait à Brest au premier bateau. J'ai pris la clé à molette sur le pupitre. Un seul coup, sur le plateau. Puis je l'ai habillé de mon uniforme, enfoncé mon alliance, arrêté ma montre à 21 h 52 pour que Yvonne ait un alibi, et je l'ai fait passer par-dessus le garde-corps. Yvonne a fait ce que je lui disais. Morvan devait m'embarquer cette nuit à la marée basse.", gives: ['aveu_gaspard'] },
      ] }
  ],

  deductions: [
    { id: 'd_accident', a: 'traine', b: 'sang_plateau', titre: "Ce n'est pas un accident", xp: 10,
      txt: "Le garde-corps est intact, les <b>sillons de talons</b> montrent un corps traîné jusqu'au vide, et la <b>tache de sang est à trente mètres du bord</b> : l'homme a été frappé sur le plateau, puis jeté. <b>C'est un meurtre.</b>",
      hint: "Rapprochez l'herbe couchée du sang sur la dalle." },
    { id: 'd_arme', a: 'labo_cle', b: 'labo_sang', titre: "L'arme du crime", facts: ['arme_phare'], xp: 15,
      txt: "Le sang sur la <b>clé à molette</b> de la salle des lampes est du <b>groupe A</b>, comme celui de la dalle. L'arme vient du phare, et le meurtrier connaissait la salle des lampes.",
      hint: "Deux analyses de sang : sont-elles compatibles ?" },
    { id: 'd_bras', a: 'corps_bras', b: 'fichier_gaspard', titre: 'La cicatrice manquante', facts: ['pas_gaspard'], xp: 20,
      txt: "La fiche du Dr Corre signale une <b>cicatrice en croix</b> à l'avant-bras gauche de Gaspard. Le cadavre n'en a aucune. <b>Ce corps n'est pas celui de Gaspard Le Goff.</b>",
      hint: "Comparez le bras du défunt à la fiche médicale du gardien." },
    { id: 'd_bague', a: 'corps_mains', b: 'photo_gaspard', titre: "Une bague qui n'a jamais été portée", facts: ['pas_gaspard'], xp: 20,
      txt: "Sur la photo, l'alliance de Gaspard a creusé un sillon profond, et ses mains sont des pelles. Le cadavre a des <b>mains blanches</b> et une bague <b>enfoncée de force</b>, sans trace au doigt. <b>Quelqu'un a passé cette bague à un mort.</b>",
      hint: "Qui porte cette alliance ? Regardez la photo de famille et les mains du défunt." },
    { id: 'd_sang_g', a: 'labo_sang', b: 'fichier_gaspard', titre: 'Un autre groupe sanguin', facts: ['pas_gaspard'], xp: 20,
      txt: "Le sang du plateau est du <b>groupe A</b>, celui de Gaspard est du <b>groupe O</b> (Dr Corre). L'homme frappé sur la dalle n'est pas Gaspard.",
      hint: "Comparez le groupe sanguin du plateau avec celui de la fiche médicale du gardien." },
    { id: 'd_dents', a: 'labo_dents', b: 'dossier_peyrot', titre: 'Le mort est Lucien Peyrot', facts: ['est_peyrot'], xp: 25,
      txt: "Le <b>bridge parisien</b> du cadavre, recollé la semaine dernière, est celui que le Dr Corre a soigné chez <b>Lucien Peyrot</b> le 7 janvier. <b>Le corps du pied de la falaise est celui de l'expert.</b>",
      hint: "Le bridge du cadavre correspond-il à un patient de l'île ?" },
    { id: 'd_reste', a: 'valise_peyrot', b: 't_corre_depart', titre: "Peyrot n'a jamais quitté l'île", facts: ['peyrot_present'], xp: 10,
      txt: "Corre et Yvonne affirment que l'expert est reparti le 8. Mais sa <b>valise est restée au dispensaire</b>, et le carnet prévoit un rendez-vous au phare le 9, à 20 h. Il n'a pas quitté Kermor.",
      hint: "Que laisse-t-on derrière soi quand on part en hâte ?" },
    { id: 'd_rdv', a: 'photo_galerie', b: 'valise_peyrot', titre: 'Le dernier rendez-vous', xp: 15,
      txt: "Le carnet de Peyrot : « 9/1, 20 h, phare, seul avec G. ». Le cliché de Léna : deux hommes sur la galerie à <b>20 h 52</b>, dont l'un en <b>ciré jaune</b> (le ciré manquait au portemanteau). Peyrot a bien rencontré Gaspard, et c'est la dernière fois qu'on l'a vu vivant.",
      hint: "Un homme en jaune sur la galerie, un ciré jaune absent de la chambre d'ami." },
    { id: 'd_vivant', a: 'tsf_cahier', b: 'journal_feu', req: ['pas_gaspard'], titre: 'Gaspard écrit après sa mort', facts: ['gaspard_vivant'], xp: 25,
      txt: "Le registre porte des entrées à <b>22 h 15, 1 h et 4 h</b> de l'écriture de Gaspard (le 7 barré), et la TSF émet à <b>22 h 20</b> un message signé G.L.G. : le gardien <b>agit après l'heure de sa prétendue mort</b>. Puisque le cadavre n'est pas le sien, <b>Gaspard est vivant</b>.",
      hint: "Qui entretient la lampe et la radio après la « mort » du gardien ?" },
    { id: 'd_cache', a: 'page_arrachee', b: 'journal_feu', titre: "Le naufrage n'était pas un accident", facts: ['naufrage_provoque'], xp: 20,
      txt: "Le registre officiel parle d'une panne de six minutes, mais le <b>feuillet original</b>, arraché et brûlé, avoue : « <b>cache posé sur la lanterne</b>, secteur sud-ouest masqué ». Gaspard a éteint volontairement la lumière pour jeter l'<i>Aurore</i> sur les rochers.",
      hint: "Une page arrachée, une page recopiée : lequel des deux registres dit la vérité ?" },
    { id: 'd_signal', a: 'signal_morvan', b: 'tsf_cahier', titre: 'Gaspard et Morvan, de mèche', facts: ['morvan_pillage'], xp: 15,
      txt: "Le bateau qui échange des éclats avec le phare le soir de l'<i>Aurore</i> s'appelle <b>MORVAN</b>, et la TSF du 9 janvier montre le même Morvan, qu'on prie de « tenir le bateau prêt » et qui répond depuis le large. Les deux hommes <b>agissent de concert</b>.",
      hint: "Le patron de pêche joue-t-il vraiment les innocents ?" },
    { id: 'd_morvan_complice', a: 'd_signal', b: 'morvan', titre: 'Morvan, complice du pillage', facts: ['morvan_complice'], xp: 15,
      txt: "Morvan a aidé Gaspard à <b>piller l'Aurore</b>. Il a menti sur sa nuit, sur sa radio, sur ses relations avec le gardien. Mais complice d'un naufrage n'est pas encore meurtrier.",
      hint: "Ce que prouve la déduction sur Morvan et Gaspard." },
    { id: 'd_mobile', a: 'telegramme_boreale', b: 'butin', req: ['ok:telegramme_boreale'], titre: "Le mobile : des lingots", facts: ['mobile_pillage'], xp: 20,
      txt: "La compagnie envoie Peyrot pour <b>surveiller Gaspard et Morvan</b>, soupçonnés de recel. Et la citerne cache <b>soixante-deux lingots d'or</b> et neuf tableaux. Gaspard a tué l'expert <b>pour protéger le butin</b>.",
      hint: "Pourquoi l'expert gênait-il quelqu'un ? Que cachait-on à la citerne ?" },
    { id: 'd_evasion', a: 'cache_gaspard', b: 'table_marees', req: ['ok:table_marees'], titre: 'Un départ cette nuit', facts: ['evasion_ce_soir'], xp: 15,
      txt: "Gaspard se cache dans la citerne, qui n'est accessible qu'à marée basse. La prochaine basse mer de nuit tombe à <b>23 h 18</b> : la <b>Sainte-Anne</b> viendra l'y chercher. <b>Il faut y être avant elle.</b>",
      hint: "Quand la grève est-elle praticable ? Que fait Gaspard dans la citerne ?" },
    { id: 'd_yvonne_ment', a: 't_yvonne', b: 'corps_mains', req: ['pas_gaspard'], titre: "Yvonne a menti en identifiant le corps", facts: ['yvonne_ment'], xp: 20,
      txt: "Yvonne a reconnu <b>son mari</b> à sa bague. Mais la bague n'a jamais été portée par cette main, et le corps n'est pas celui de Gaspard. Soit l'épouse s'est trompée, soit <b>elle a menti pour couvrir quelqu'un</b>.",
      hint: "Comment une épouse peut-elle se tromper sur le cadavre de son mari ?" },
    { id: 'd_complice', a: 'd_yvonne_ment', b: 'yvonne', titre: "Yvonne, complice de Gaspard", facts: ['yvonne_complice'], xp: 15,
      txt: "En identifiant un faux cadavre, en ravitaillant la citerne et en assurant la veille du feu, <b>Yvonne couvre son mari</b>. Elle n'a pas tué Peyrot, mais elle est sa complice dans la mise en scène.",
      hint: "Qui a besoin que Gaspard soit officiellement mort ?" },
    { id: 'd_morvan_mer', a: 't_anselme_vu', b: 'morvan', refute: true, titre: 'Morvan : en mer pendant le drame', xp: 10,
      txt: "Le père Anselme a vu la <b>Sainte-Anne appareiller à 19 h 45</b>, feux éteints, et rentrer à 5 h 20 : Morvan était au large à l'heure du meurtre. Il est coupable de pillage, mais <b>pas du meurtre de Peyrot</b>.",
      hint: "Où était la Sainte-Anne à 21 h 40 ?" },
    { id: 'd_lena_alibi', a: 'tsf_cahier', b: 'lena', refute: true, titre: 'Léna : au logis, à la radio', xp: 10,
      txt: "Léna a envoyé son article à <b>21 h 35</b> depuis la radio du logis, sous la surveillance d'Yvonne. À l'heure du crime, elle était à l'intérieur : <b>elle est hors de cause</b>.",
      hint: "La radio du logis garde la trace de ses messages." },
    { id: 'd_anselme_veillee', a: 'cahier_veillee', b: 'anselme', refute: true, titre: 'Anselme : une veillée avec témoins', xp: 10,
      txt: "Le père Anselme a présidé la <b>veillée de prière de 20 h 30 à 23 h</b>, devant sept paroissiens. Il n'a pas pu frapper Peyrot sur le plateau à 21 h 40.",
      hint: "Un cahier de chapelle peut-il servir d'alibi ?" },
    { id: 'd_corre_alibi', a: 'carnet_visites', b: 'corre', refute: true, titre: 'Corre : à la ferme de Ménez', xp: 10,
      txt: "Le Dr Corre était à la <b>ferme de Ménez</b> de 20 h 30 à 1 h 10, au chevet d'une accouchée. Il n'était pas à la falaise. Il a menti pour se protéger, <b>pas pour tuer</b>.",
      hint: "Le carnet du médecin couvre toute sa nuit." }
  ],

  events: [
    { id: 'revelation', req: ['pas_gaspard'], twist: { ico: '🎭', titre: "Ce n'est pas Gaspard", txt: "Les mains, la cicatrice, le sang : <b>le mort de la chapelle n'est pas Gaspard Le Goff</b>. Quelqu'un va être enterré à l'aube sous le nom d'un homme qui n'est pas mort.<br><br>Si le gardien est vivant, il est sur l'île, et une seule cachette est assez discrète : la <b>vieille citerne du fort</b>, que la mer ne laisse approcher qu'à marée basse. Regardez la table des marées. <b>Gaspard Le Goff apparaît désormais dans la liste des suspects.</b>" } },
    { id: 'complice', req: ['yvonne_ment'], twist: { ico: '💔', titre: 'La veuve a menti', txt: "Yvonne a reconnu un cadavre qui n'était pas celui de son mari. Ce n'est pas une erreur : <b>c'est une complicité</b>. La veuve éplorée a joué la comédie, et probablement ravitaillé le fugitif. Confrontez-la, mais gardez à l'esprit qu'elle n'a peut-être pas tué." } },
    { id: 'butin', req: ['ok:cadenas_citerne'], twist: { ico: '💰', titre: "Le trésor de l'Aurore", txt: "Soixante-deux lingots d'or, neuf tableaux. Le naufrage de l'Aurore n'a rien d'une fatalité : <b>c'était un pillage organisé</b>, et celui qui l'avait compris, l'expert Peyrot, est <b>mort pour qu'on ne le dise pas</b>." } }
  ],

  accusation: {
    questions: [
      { id: 'coupable', label: 'Qui a tué le corps retrouvé au pied de la falaise ?', type: 'suspect', right: 'gaspard' },
      { id: 'corps', label: 'Qui était réellement le mort ?', right: 'peyrot', opts: [
        { id: 'gaspard', txt: 'Gaspard Le Goff, le gardien, comme le dit sa veuve' },
        { id: 'peyrot', txt: "Lucien Peyrot, l'expert de la compagnie d'assurances" },
        { id: 'matelot', txt: "Un matelot rescapé de l'Aurore" },
        { id: 'inconnu', txt: "Un inconnu dont on ne saura jamais le nom" }] },
      { id: 'mobile', label: 'Quel était le mobile du meurtre ?', right: 'pillage', opts: [
        { id: 'pillage', txt: "Empêcher l'expert de prouver que l'Aurore avait été pillée" },
        { id: 'jalousie', txt: 'Une jalousie amoureuse' },
        { id: 'dette', txt: 'Une dette de jeu ou de contrebande' },
        { id: 'folie', txt: "Un coup de folie dans la tempête, sans préméditation" }] },
      { id: 'complice', label: "Qui a aidé Gaspard à maquiller sa mort ?", right: 'yvonne', opts: [
        { id: 'yvonne', txt: 'Yvonne Le Goff, sa femme' },
        { id: 'morvan', txt: 'Yann Morvan, le patron de pêche' },
        { id: 'corre', txt: 'Le Dr Corre, par son faux certificat' },
        { id: 'aucun', txt: 'Personne : Gaspard a tout fait seul' }] },
      { id: 'pillage', label: "Qui a aidé Gaspard à piller l'Aurore ?", right: 'morvan', opts: [
        { id: 'morvan', txt: 'Yann Morvan, le patron de la Sainte-Anne' },
        { id: 'lena', txt: 'Léna Kerjean, la journaliste' },
        { id: 'anselme', txt: 'Le père Anselme' },
        { id: 'aucun', txt: 'Personne : Gaspard a agi seul' }] }
    ],
    preuves: { need: 3, max: 4, good: ['d_bras', 'd_bague', 'd_sang_g', 'd_dents', 'd_arme', 'd_vivant', 'd_yvonne_ment', 'd_complice', 'd_mobile', 'd_rdv', 'labo_cle', 'labo_dents', 'labo_sang', 'aveu_gaspard', 'aveu_yvonne', 'aveu_morvan'] },
    endings: [
      { id: 'parfait', ton: 'win', base: 70, titre: 'La lumière sur Kermor', when: c => c.allRight && c.good >= c.need,
        txt: `<p>Marée basse, 23 h 18. Vous êtes à la citerne avant la <i>Sainte-Anne</i>. <b>Gaspard Le Goff</b> vous attend dans le noir, adossé à la pierre. Il lève les mains sans un mot.</p>
        <p>Yvonne est arrêtée pour complicité et faux témoignage, Morvan est cueilli au large avec ses lingots, et le Dr Corre sera poursuivi pour son certificat de complaisance. <b>Lucien Peyrot, 47 ans, expert de La Boréale</b>, aura des funérailles à Paris sous son vrai nom.</p>
        <p>L'<i>Aurore</i> avait été jetée sur les roches par la main même qui devait l'en préserver. <i>« Une enquête sans faille, inspecteur. La mer a rendu ses morts, et vous leur avez rendu leur nom. »</i></p>` },
      { id: 'identite', ton: 'partial', base: 35, titre: 'Un mort sans nom', when: c => c.culprit && c.good >= c.need && !c.rm.corps,
        txt: `<p>Vous avez arrêté Gaspard, et il avoue. Mais vous n'avez pas su dire <b>qui il avait tué</b> : le parquet doute d'une victime que vous n'identifiez pas. L'avocat de la défense plaide une chute accidentelle d'un inconnu, et l'affaire s'enlise.</p>
        <p>Lucien Peyrot reposera un temps encore sous le nom de Gaspard, au cimetière de Kermor. Il aura fallu un an pour que sa famille obtienne la vérité.</p>` },
      { id: 'coupable_seul', ton: 'win', base: 58, titre: 'Le coupable démasqué, la complice libre', when: c => c.culprit && c.good >= c.need && c.rm.corps && !c.rm.complice,
        txt: `<p>Gaspard est arrêté à la citerne, et il avoue. Mais vous avez mal désigné qui l'a aidé à maquiller sa mort : <b>Yvonne</b> n'est pas poursuivie, faute de preuves nettes contre elle. Elle quitte l'île, et l'on ne retrouve jamais le panier d'osier brodé.</p>
        <p>Un travail solide, mais pas assez fin : le dossier de la complicité reste ouvert.</p>` },
      { id: 'bien_joue', ton: 'win', base: 58, titre: 'Coupable démasqué', when: c => c.culprit && c.good >= c.need,
        txt: `<p>Gaspard Le Goff est arrêté à la citerne et condamné à vingt ans. Mais quelques détails restaient flous : le mobile réel, ou l'aide apportée par Morvan au pillage. L'avocat s'y engouffre, et le procès est long.</p>
        <p>L'affaire est résolue, mais pas avec toute la limpidité qu'on attendait de vous.</p>` },
      { id: 'non_lieu', ton: 'partial', base: 35, titre: 'Non-lieu', when: c => c.culprit,
        txt: `<p>Vous aviez raison sur le coupable, mais <b>vos preuves sont minces</b>. L'avocat de Gaspard les démonte une à une : une clé à molette, une bague, des lunettes cassées… Le juge prononce un <b>non-lieu</b>.</p>
        <p>Gaspard embarque sur la <i>Sainte-Anne</i> à la marée suivante et disparaît dans le Brésil. Vous aviez raison, mais vous n'avez pas su le prouver.</p>` },
      { id: 'faux_morvan', ton: 'lose', base: 8, titre: 'Le contrebandier désigné', when: c => c.ans.coupable === 'morvan',
        txt: `<p>Yann Morvan, contrebandier notoire, menteur sur sa nuit : le coupable idéal. Vous le faites arrêter. Il avouera le pillage de l'<i>Aurore</i>, mais jurera jusqu'au bout n'avoir jamais touché Peyrot, et <b>il disait vrai</b> : il était au large.</p>
        <p>Gaspard Le Goff s'évapore dans la nuit, à bord d'un autre bateau. La presse vous reproche d'avoir accusé le mauvais homme.</p>` },
      { id: 'faux_lena', ton: 'lose', base: 8, titre: 'La journaliste dans la tourmente', when: c => c.ans.coupable === 'lena',
        txt: `<p>Léna Kerjean a fouillé le phare, caché une photographie, volé une page du registre : une coupable parfaite. Vous la mettez en garde à vue. <b>Elle était à la radio, avec Yvonne, au moment du crime.</b></p>
        <p>Elle sortira de prison avec une série d'articles qui détruira votre carrière. Pendant ce temps, Gaspard dort au chaud, dans une cache que personne n'a ouverte.</p>` },
      { id: 'faux_anselme', ton: 'lose', base: 8, titre: 'Le prêtre et la tempête', when: c => c.ans.coupable === 'anselme',
        txt: `<p>Le père Anselme a découvert le corps, il a menti sur l'heure, il garde les clés de la citerne : vous le faites interroger. Il ne vous dira rien, <b>par fidélité à un secret qu'il porte</b>. Il fait neuf jours de garde à vue avant que sept témoins de la veillée ne prouvent son innocence.</p>
        <p>Le temps que la vérité éclate, Gaspard a quitté l'île.</p>` },
      { id: 'faux_corre', ton: 'lose', base: 8, titre: 'Le médecin sacrifié', when: c => c.ans.coupable === 'corre',
        txt: `<p>Le Dr Corre a signé un permis trop vite, menti sur son pensionnaire : vous l'accusez d'un crime qu'il n'a pas commis. Son carnet de visites aurait dû vous alerter : <b>il accouchait une fermière à l'heure du meurtre</b>.</p>
        <p>Brisé, le médecin quitte l'île. Le vrai coupable, lui, le regarde partir depuis la citerne.</p>` },
      { id: 'faux_yvonne', ton: 'lose', base: 8, titre: 'La veuve accusée', when: c => c.ans.coupable === 'yvonne',
        txt: `<p>Yvonne Le Goff a menti en identifiant le corps, et elle ravitaille la cachette : vous la jugez coupable du meurtre. <b>Elle n'était pas sur le plateau</b> : elle était à la radio avec la journaliste. Complice, oui. Meurtrière, non.</p>
        <p>Pendant qu'elle plaide, Gaspard, lui, s'embarque tranquillement sur la <i>Sainte-Anne</i> à la marée basse. Il laisse sa femme payer pour lui.</p>` },
      { id: 'faux', ton: 'lose', base: 8, titre: 'Mauvaise piste', when: () => true,
        txt: `<p>Votre accusation ne tient pas. Le procureur la rejette, et l'enterrement a lieu à l'aube : un inconnu est mis en terre sous le nom de Gaspard Le Goff, et le véritable meurtrier quitte l'île à la marée suivante.</p>` }
    ]
  },

  verite: `<p><b>Ce qui s'est vraiment passé.</b> Dans la nuit du 27 au 28 décembre, le gardien <b>Gaspard Le Goff</b> et le patron <b>Yann Morvan</b> ont jeté le cargo <i>Aurore</i> sur les Roches de Kermor en masquant le feu six minutes (cache sur la lanterne, signaux au morse). Morvan a récupéré <b>soixante-deux lingots et neuf tableaux</b>, cachés dans la vieille citerne, sous cadenas (code <b>0215</b>, l'heure du choc). Gaspard a recopié la page du registre et brûlé l'originale.</p>
  <p>La compagnie d'assurances a envoyé <b>Lucien Peyrot</b>, 47 ans, expert, myope et patient. Hébergé chez le Dr Corre, il a soigné son bridge le 7 janvier, découvert le 8 une porte neuve à la citerne et une page recopiée au registre. Le 9, pendant la tempête, il donne rendez-vous à Gaspard sur la galerie du phare (20 h 52 : la photographie de Léna). Gaspard le frappe à 21 h 40 avec la <b>clé à molette</b> de la salle des lampes, le traîne sur le plateau, le <b>revêt de son uniforme, lui enfonce son alliance</b>, arrête sa montre à 21 h 52 (l'heure où Yvonne était à la radio avec Léna) et le jette de la falaise. Il garde le <b>ciré jaune</b> de Peyrot.</p>
  <p>Gaspard se réfugie à la citerne, ravitaillé par <b>Yvonne</b> (le panier d'osier). Il entretient le feu : les lignes de 22 h 15, 1 h et 4 h du registre sont de sa main. Yvonne identifie le corps le matin, et obtient du <b>Dr Corre</b>, terrorisé et persuadé que Peyrot est le mort (le bridge recollé), un permis d'inhumer immédiat. Morvan, qui sortait en mer à 19 h 45 pour attendre le signal de Gaspard, doit l'embarquer cette nuit à la <b>marée basse de 23 h 18</b>.</p>
  <p><b>Les fausses pistes :</b> Morvan (mensonges sur sa nuit, bottes 44) est complice du pillage, pas du meurtre ; Léna (photo cachée, page volée) était à la radio ; le père Anselme (lueur à la citerne, mensonge sur l'heure) garde le secret d'une confession ; le Dr Corre a menti par peur, il accouchait à la ferme de Ménez à l'heure du crime.</p>`
});
