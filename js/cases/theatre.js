/* =========================================================
   AFFAIRE 2 — Le Dernier Rideau  (★★ — sabotage au théâtre)
   ========================================================= */
window.CASES = window.CASES || [];
CASES.push({
  id: 'theatre', num: 2, titre: 'Le Dernier Rideau', sous: "La nuit de la première, un lustre s'effondre",
  difficulte: 2, duree: '50–70 min', xp: 220, ico: '🎭', dossier: 'N° 52-A', lieuTxt: "Théâtre de l'Éclat, Paris 9e", date: 'Samedi 21 février, soirée de première',
  accroche: "La grande tragédienne Isabelle Montclair meurt sous un lustre devant 600 spectateurs. Accident ? Un homme avoue déjà… trop vite.",
  victime: { nom: 'Isabelle Montclair', age: 44, profession: 'Tragédienne, co-propriétaire du théâtre', cause: 'Écrasée par un lustre de scène', heure: '22 h 31',
    look: { skin: '#e8c6a8', hair: '#1d130e', style: 'bob', clothes: '#7a1f27', collar: 'dress', extra: 'pearls', bg: '#5a3040' } },
  briefing: `<p>Samedi soir, première de <i>Phèdre</i> au Théâtre de l'Éclat. Au dernier tableau, au moment où Isabelle Montclair prononce « Je meurs », le grand lustre de scène se décroche et l'écrase devant la salle comble.</p>
  <p>La police du 9<sup>e</sup> conclut à un accident : usure d'un câble. Mais le juge d'instruction a un doute : <b>on ne meurt pas si pile à l'heure de sa mort au théâtre</b>. Il vous confie l'enquête. Et déjà, un homme s'accuse : le régisseur général…</p>
  <p class="tip">💡 <b>Cette fois :</b> les suspects ne sont pas tous sincères, et <b>une confession n'est pas une preuve</b>. Cherchez comment, quand et par qui la machine a été truquée. Certaines salles ne s'ouvriront qu'avec de bonnes déductions.</p>`,
  depart: ['rapport'],

  lieux: [
    { id: 'scene', nom: 'La scène', deco: 'scene', map: [34, 2, 32, 22],
      desc: "Le plateau est encore jonché des débris du lustre. La craie a marqué l'endroit où Isabelle est tombée. Les projecteurs, eux, éclairent un décor de palais vide.",
      objets: [
        { clue: 'lustre', x: 50, y: 78, ico: '🕯️', label: 'Débris du lustre' },
        { clue: 'corde', x: 24, y: 24, ico: '🪢', label: 'Bout de corde pendu' },
        { clue: 'cable_secu', x: 76, y: 30, ico: '⛓️', label: 'Câble de sécurité' },
        { clue: 'marque_sol', x: 28, y: 76, ico: '❌', label: 'Marques au sol' }
      ] },
    { id: 'coulisses', nom: 'Les coulisses', deco: 'coulisses', map: [2, 2, 30, 22],
      desc: "Cordages, décors empilés, échelle qui monte aux cintres. L'endroit où l'on voit tout et où l'on n'est vu de personne.",
      objets: [
        { clue: 'tableau_cles', x: 18, y: 34, ico: '🔑', label: 'Tableau des clés' },
        { clue: 'registre_cles', x: 40, y: 74, ico: '📒', label: 'Registre des clés' },
        { clue: 'veste_basile', x: 60, y: 40, ico: '🧥', label: 'Veste accrochée' },
        { clue: 'echelle', x: 89, y: 48, ico: '🪜', label: 'Échelle des cintres' }
      ] },
    { id: 'regie', nom: 'La régie', deco: 'regie', map: [68, 2, 30, 22],
      desc: "La cabine de régie, au fond de la salle. C'est ici que Basile Perrin « appelle » chaque effet dans son micro, sur la foi de la feuille de conduite.",
      objets: [
        { clue: 'feuille_conduite', x: 26, y: 70, ico: '📋', label: 'Feuille de conduite' },
        { clue: 'cahier_mise_en_scene', x: 50, y: 70, ico: '📖', label: 'Cahier de mise en scène' },
        { clue: 'journal_regie', x: 74, y: 70, ico: '📔', label: 'Journal de régie' }
      ] },
    { id: 'loge', nom: "La loge d'Isabelle", deco: 'loge', map: [2, 28, 30, 26],
      desc: "La loge n° 1. Miroir cerné d'ampoules, fleurs fanées, et ce parfum de poudre qui ne partira jamais.",
      objets: [
        { clue: 'lettre_promoteur', x: 38, y: 62, ico: '✉️', label: 'Lettre sur la coiffeuse' },
        { clue: 'agenda_isabelle', x: 56, y: 62, ico: '📔', label: "Agenda d'Isabelle" },
        { clue: 'carte_bouquet', x: 84, y: 52, ico: '💐', label: 'Bouquet' },
        { clue: 'fiche_essayage', x: 14, y: 38, ico: '📄', label: 'Fiche punaisée' },
        { clue: 'ciseaux', x: 86, y: 74, ico: '✂️', label: 'Panier de couture' }
      ] },
    { id: 'foyer', nom: 'Le foyer', deco: 'foyer', map: [34, 28, 32, 26],
      desc: "Le grand foyer rouge et or. Le vestiaire, le guichet, les affiches… tout le monde y est passé ce soir-là.",
      objets: [
        { clue: 'liste_invites', x: 30, y: 44, ico: '📜', label: "Liste d'invités" },
        { clue: 'photo_parvis', x: 70, y: 30, ico: '🖼️', label: 'Photographie de presse' },
        { clue: 'vestiaire', x: 56, y: 74, ico: '🎫', label: 'Vestiaire' },
        { clue: 'fiche_standard', x: 44, y: 62, ico: '☎️', label: 'Standard téléphonique' },
        { clue: 'plaque', x: 12, y: 44, ico: '🏛️', label: 'Plaque inaugurale' },
        { clue: 'critique_brouillon', x: 88, y: 62, ico: '📝', label: 'Papier froissé' }
      ] },
    { id: 'bureau', nom: 'Le bureau du directeur', deco: 'bureau', map: [68, 28, 30, 26], req: ['ev:perquisition'],
      desc: "Le bureau de Maurice Delorme : affiches encadrées, coffre-fort, odeur de tabac blond. Vous y entrez avec une commission rogatoire.",
      objets: [
        { clue: 'coffre', x: 14, y: 40, ico: '🔐', label: 'Coffre-fort' },
        { clue: 'encrier', x: 62, y: 62, ico: '🖋️', label: 'Encrier et plume' },
        { clue: 'cutter', x: 84, y: 70, ico: '🔧', label: 'Tiroir du bureau' }
      ] }
  ],

  indices: {
    rapport: { type: 'document', ico: '📋', titre: 'Rapport du commissariat', stamp: 'CONFIDENTIEL', heure: '22:31', heureTxt: 'Mort d\'Isabelle Montclair',
      txt: `<p><b>Victime :</b> Isabelle Montclair, 44 ans, tragédienne, co-propriétaire du théâtre.<br><b>Faits :</b> samedi 21 février, 22 h 31, dernier tableau de <i>Phèdre</i>. Le lustre de scène (≈ 90 kg) s'effondre sur la comédienne.</p><p><b>Conclusion provisoire :</b> <i>accident, usure d'un câble</i>. Le juge d'instruction demande néanmoins une enquête approfondie.</p><p>Le régisseur général, Basile Perrin, s'est présenté spontanément pour déclarer « avoir tué Mademoiselle Montclair ».</p>` },
    lustre: { type: 'objet', ico: '🕯️', titre: 'Débris du lustre',
      txt: `<p>Un lourd lustre de bronze et de cristal, réduit en miettes. Il est tombé <b>à la verticale</b>, sans balancement : il n'a pas glissé, il a été lâché d'un coup. La marque d'impact est exactement au centre de la scène, là où la comédienne se tenait.</p>` },
    corde: { type: 'objet', ico: '🪢', titre: 'Extrémité de la corde',
      txt: `<p>Le bout de la corde de chanvre qui soutenait le lustre pend encore des cintres. Les fibres de l'extrémité sont <b>nettes sur environ les quatre cinquièmes</b>, puis effilochées et déchirées sur le reste.</p>`,
      lab: { gives: ['labo_corde'] } },
    labo_corde: { type: 'analyse', ico: '🧪', titre: 'Analyse de la corde', stamp: 'LABORATOIRE',
      txt: `<p><b>La corde a été sciée.</b> Section franche sur 80 % du diamètre, faite avec <b>une lame fine et très tranchante</b> (rasoir ou cutter), pas avec des ciseaux. Les 20 % restants ont cédé sous le poids.</p><p>La poussière déposée sur la partie coupée indique que la coupe date de <b>plusieurs heures avant le spectacle</b> : l'après-midi, au plus tard.</p>` },
    cable_secu: { type: 'objet', ico: '⛓️', titre: 'Câble de sécurité',
      txt: `<p>Chaque lustre doit être doublé d'un <b>câble de sécurité</b> accroché à un œillet des cintres. Celui-ci est intact, mais le mousqueton est <b>ouvert</b> : le câble n'a pas cédé, <b>quelqu'un l'a décroché</b>.</p>` },
    marque_sol: { type: 'objet', ico: '❌', titre: 'Marques au sol',
      txt: `<p>Sur le plancher de la scène, deux croix de ruban adhésif : une <b>blanche</b>, ancienne, à jardin (loin du lustre), et une <b>bleue</b>, toute neuve, collée par-dessus, exactement <b>sous le lustre</b>. Ce sont les marques de jeu de l'actrice : où elle doit mourir.</p><p class="note">Quelqu'un a déplacé la mort d'Isabelle de plusieurs mètres.</p>` },

    tableau_cles: { type: 'objet', ico: '🔑', titre: 'Tableau des clés',
      txt: `<p>Un panneau de bois avec trois crochets numérotés : <b>n° 1 : régisseur</b>, <b>n° 2 : machiniste</b>, <b>n° 3 : direction</b>. Chacun ouvre la porte des cintres. Il n'existe pas d'autre clé.</p>` },
    registre_cles: { type: 'document', ico: '📒', titre: 'Registre des clés', heure: '15:20', heureTxt: 'Clé n° 3 (direction) sortie',
      txt: `<p>Le cahier où l'on note les emprunts de clés :</p><p>— <b>12 h 00</b> : clé 2 (machiniste) — vérification du gréement — rendue 12 h 20.<br>— <b>15 h 20</b> : clé 3 <i>sortie… pas de nom</i> — rendue à <b>15 h 50</b>.<br>— <b>18 h 05</b> : clé 1 (régisseur) — contrôle des projecteurs — rendue 18 h 25.</p>` },
    veste_basile: { type: 'objet', ico: '🧥', titre: 'Veste de Basile',
      txt: `<p>La grosse veste de marin de Basile Perrin, accrochée à un clou. Dans la poche, <b>une addition du Café du Passage</b>.</p>`, gives: ['addition_bistrot'] },
    addition_bistrot: { type: 'document', ico: '🧾', titre: 'Addition du Café du Passage', heure: '15:25', heureTxt: 'Basile et Hugo au café',
      txt: `<p>« Café du Passage — 2 cafés, 2 calvas — <b>15 h 25</b> — table 4. » Signé au dos : <i>B.P.</i> et <i>H.L.</i> Le serveur a daté et paraphé.</p>` },
    echelle: { type: 'objet', ico: '🪜', titre: 'Échelle des cintres',
      txt: `<p>L'échelle de fer qui monte aux cintres. Sur le troisième barreau, accroché à une écharde : <b>un fil de velours noir</b>, fin, soyeux.</p>`, gives: ['fibre_velours'] },
    fibre_velours: { type: 'objet', ico: '🧵', titre: 'Fil de velours noir',
      txt: `<p>Un fil noir et soyeux, trouvé sur l'échelle des cintres. Ce n'est pas un vêtement de machiniste.</p>`,
      lab: { gives: ['labo_velours'] } },
    labo_velours: { type: 'analyse', ico: '🧪', titre: 'Analyse du fil noir', stamp: 'LABORATOIRE',
      txt: `<p><b>Velours de soie italien</b>, noir, coupe de smoking. Étoffe coûteuse : « le genre de velours qu'on ne trouve que chez un tailleur de luxe ». Pas dans les costumes du théâtre, qui sont en coton.</p>` },

    feuille_conduite: { type: 'document', ico: '📋', titre: 'Feuille de conduite', stamp: 'PIÈCE CLÉ', heure: '17:00', heureTxt: 'Conduite corrigée déposée en régie',
      txt: `<p>La « conduite » : la liste des effets que Basile appelle au micro. La <b>ligne 88</b> a été ajoutée à la main, en <b>encre violette</b>, au crayon-plume : <i>« LX 88 — Lustre : lâcher le frein 1 sec. sur “Je meurs”. Effet de frisson. »</i></p><p>Pas de signature. Le papier est neuf, collé sur la conduite imprimée.</p>` },
    cahier_mise_en_scene: { type: 'document', ico: '📖', titre: 'Cahier de mise en scène', heure: '14:00', heureTxt: 'Mise en scène modifiée',
      txt: `<p>Le cahier du metteur en scène. Page du dernier tableau, nouvelle annotation en <b>encre violette</b> : <i>« 14 h. La mort de Phèdre : CENTRE, sous le lustre. Plus de frisson. Plus de danger. »</i></p><p>L'ancien placement, à jardin, est barré.</p>` },
    journal_regie: { type: 'document', ico: '📔', titre: 'Journal de régie', heure: '22:25', heureTxt: 'Lola signalée en coulisses',
      txt: `<p>Le journal de bord de la régie : <br><b>22 h 25</b> — Mlle Vasseur signalée en coulisses côté jardin, en costume de Phèdre, <i>avant la fin du dernier tableau</i>.<br><b>22 h 31</b> — Top 88 donné. Frein relâché. Chute.<br><b>22 h 32</b> — « Arrêtez ! Rideau ! » (B.P.)</p>` },

    lettre_promoteur: { type: 'document', ico: '✉️', titre: 'Lettre des Éditions Rivière-Immo',
      txt: `<p><i>« Chère Madame, notre offre est ferme : <b>4 millions de francs</b> pour votre moitié du Théâtre de l'Éclat. Comme convenu, l'acte sera signé <b>lundi</b>. Les travaux de démolition débuteront au printemps : un parking de 300 places sur le site. »</i></p>` },
    agenda_isabelle: { type: 'document', ico: '📔', titre: "Agenda d'Isabelle",
      txt: `<p>L'écriture ample d'Isabelle :</p><p><b>Vendredi</b> — <i>Annoncé à M. que je vends lundi. Il est devenu blanc. « Tu ne feras pas ça. » Il m'a regardée comme jamais.</i></p><p><b>Samedi</b> — <i>Première. Cette salle ne mourra pas sans moi. Je veux une dernière mort magnifique.</i></p>` },
    carte_bouquet: { type: 'document', ico: '💐', titre: 'Carte du bouquet',
      txt: `<p>Un bouquet de roses blanches, avec un carton : <i>« Pour la plus grande. Rideau sur une carrière. — H.P. »</i></p><p class="note">Hector Pinel, le critique, envoie des fleurs à ses victimes.</p>` },
    fiche_essayage: { type: 'document', ico: '📄', titre: "Fiche d'essayage", heure: '15:10', heureTxt: 'Essayage de Lola chez Odette',
      txt: `<p>Fiche de costume punaisée au mur : « Essayage Mlle Vasseur (Phèdre, robe de doublure) — <b>de 15 h 10 à 16 h 15</b>, loge n° 4. Paraphé O.G. »</p>` },
    ciseaux: { type: 'objet', ico: '✂️', titre: 'Ciseaux de couturière',
      txt: `<p>De grands ciseaux de tailleur, aux lames <b>émoussées</b> par trente ans d'usage, dans le panier de couture d'Odette.</p>`,
      lab: { gives: ['labo_ciseaux'] } },
    labo_ciseaux: { type: 'analyse', ico: '🧪', titre: 'Analyse des ciseaux', stamp: 'LABORATOIRE',
      txt: `<p>Aucune trace de chanvre. Les lames, ébréchées, <b>écrasent</b> les fibres au lieu de les trancher : elles n'ont pas pu produire une section nette comme celle de la corde.</p>` },

    liste_invites: { type: 'document', ico: '📜', titre: "Liste des invités d'honneur", heure: '22:00', heureTxt: 'Delorme dans la loge n° 1 avec M. Duval',
      txt: `<p>Loge d'honneur n° 1 : <b>M. Delorme</b> et <b>M. Duval</b> (cabinet du ministre), de 22 h 00 à la fin. Rangée 5, fauteuil 12 : <b>M. Pinel</b> (presse).</p>` },
    vestiaire: { type: 'document', ico: '🎫', titre: 'Souche de vestiaire', heure: '22:18', heureTxt: 'Hector reprend son manteau',
      txt: `<p>Souche n° 212 : un manteau de loden et un chapeau gris rendus à <b>22 h 18</b> à M. Pinel, rangée 5. Tampon de l'ouvreuse.</p>` },
    photo_parvis: { type: 'photo', ico: '🖼️', titre: 'Photographie du parvis', heure: '22:25', heureTxt: 'Hector sur le parvis',
      photo: { ico: '🎩', cap: "Hector Pinel quitte le théâtre — 22 h 25 (horloge de l'Éclat)" },
      txt: `<p>Une photographie de presse prise sur le parvis, l'horloge du théâtre visible : <b>22 h 25</b>. On y reconnaît, de dos, Hector Pinel qui hèle un taxi.</p>` },
    fiche_standard: { type: 'document', ico: '☎️', titre: 'Fiche du standard téléphonique', heure: '14:50', heureTxt: 'Appel Delorme → ministère',
      txt: `<p>Le registre du standard : <b>14 h 50 – 15 h 00</b> — poste 12 (direction) → Cabinet du Ministre, <b>durée : 10 minutes</b>. Aucune autre communication de la direction jusqu'à 17 h.</p>` },
    plaque: { type: 'photo', ico: '🏛️', titre: 'Plaque inaugurale', photo: { ico: '🏛️', cap: "Théâtre de l'Éclat — fondé en 1938" },
      txt: `<p>La plaque de marbre du foyer : <i>« Théâtre de l'Éclat. Fondé en <b>1938</b> par Auguste Delorme. Que le rideau ne tombe jamais. »</i></p><p class="note">Auguste Delorme : le père de Maurice.</p>` },
    critique_brouillon: { type: 'document', ico: '📝', titre: 'Brouillon de critique',
      txt: `<p>Un papier froissé, tapé à la machine : <i>« …Mme Montclair, qui joue la mort depuis vingt ans, devrait enfin la prendre au sérieux. Il faudrait que <b>le lustre lui tombe dessus</b> pour qu'elle cesse de cabotiner. »</i></p>` },

    coffre: { type: 'objet', ico: '🔐', titre: 'Coffre-fort du directeur',
      txt: `<p>Un coffre-fort à serrure à <b>quatre chiffres</b>. Sur la porte, une petite plaque : <i>« Là où tout a commencé »</i>.</p>`,
      puzzle: { type: 'code', len: 4, answer: '1938', hint: "L'année de la fondation du théâtre, gravée quelque part dans le foyer.", okMsg: 'Le coffre s\'ouvre !', gives: ['pacte_associes'] },
      txtOk: `<p>Un seul document dans le coffre : le <b>pacte d'associés</b>.</p>` },
    pacte_associes: { type: 'document', ico: '📜', titre: "Pacte d'associés", stamp: 'PIÈCE CLÉ',
      txt: `<p><b>Article 7.</b> <i>En cas de décès de l'un des associés, l'autre se voit attribuer l'intégralité des parts du défunt <u>au prix symbolique de 1 000 francs</u>, avant toute cession à un tiers.</i> Signé Maurice Delorme et Isabelle Montclair.</p><p class="note">Si Isabelle vendait lundi, le pacte ne servait plus à rien. Si elle mourait samedi…</p>` },
    encrier: { type: 'objet', ico: '🖋️', titre: 'Encrier violet',
      txt: `<p>Un encrier de verre taillé rempli d'une encre <b>violette</b>, et un stylo-plume. Le bec est taché de la même encre que celle des annotations du cahier de mise en scène.</p>`,
      lab: { gives: ['labo_encre'] } },
    labo_encre: { type: 'analyse', ico: '🧪', titre: "Analyse comparée des encres", stamp: 'LABORATOIRE',
      txt: `<p><b>Encre violette « Pourpre de Lenoir »</b>, très rare, vendue à une seule adresse parisienne. Les annotations de la conduite et du cahier de mise en scène sont de la même encre que celle de l'encrier. <i>Facture au nom de M. Delorme, une bouteille par mois.</i></p>` },
    cutter: { type: 'objet', ico: '🔧', titre: 'Cutter de scénographe',
      txt: `<p>Au fond d'un tiroir, un cutter à lame rétractable, soigneusement essuyé. La lame est <b>neuve</b>, mais le corps porte encore de fines <b>fibres jaunâtres</b> coincées dans la charnière.</p>`,
      lab: { gives: ['labo_cutter'] } },
    labo_cutter: { type: 'analyse', ico: '🧪', titre: 'Analyse du cutter', stamp: 'LABORATOIRE',
      txt: `<p>Les fibres coincées dans la charnière sont du <b>chanvre</b>, de même nature et même teinture que la corde du lustre. La lame a été changée récemment : l'ancienne a servi à une coupe de chanvre.</p>` },

    /* Témoignages */
    alibi_delorme: { type: 'temoignage', ico: '🗣️', titre: 'Delorme : sa soirée', heure: '22:31', heureTxt: 'Delorme dans la loge n° 1',
      txt: `<p><i>« Dans ma loge d'honneur, avec M. Duval du ministère. Nous avons vu le lustre tomber sous nos yeux. »</i></p>` },
    alibi_delorme_apm: { type: 'temoignage', ico: '🗣️', titre: 'Delorme : son après-midi', heure: '15:00', heureTxt: 'Delorme affirme être au téléphone',
      txt: `<p><i>« À mon bureau, au téléphone avec le cabinet du ministre. Une longue conversation entre 15 h et 16 h. »</i></p>` },
    aveu_basile: { type: 'temoignage', ico: '🗣️', titre: 'Aveu de Basile Perrin', stamp: 'AVEU ?', heure: '22:31', heureTxt: 'Basile donne le top 88',
      txt: `<p><i>« J'ai donné le top 88. J'ai lâché le frein comme sur la feuille, et le lustre est tombé. C'est moi. »</i> Basile Perrin se dénonce.</p>` },
    temoin_basile: { type: 'temoignage', ico: '🗣️', titre: 'Basile : la conduite imposée', heure: '17:00', heureTxt: 'Conduite corrigée reçue',
      txt: `<p>Basile a trouvé la conduite corrigée <b>sur son pupitre à 17 h</b>, à l'encre violette, sans signature. Le patron lui avait demandé de la suivre <i>« à la lettre, sans poser de questions »</i>.</p>` },
    alibi_lola: { type: 'temoignage', ico: '🗣️', titre: 'Lola : sa soirée',
      txt: `<p><i>« Dans ma loge, à relire mon texte, seule. »</i></p>` },
    confidence_lola: { type: 'temoignage', ico: '🗣️', titre: 'Lola : la promesse de Maurice',
      txt: `<p>Lola et Maurice Delorme sont amants depuis un an. Il lui a promis le rôle de Phèdre : <i>« Après la première, Isabelle ne sera plus un problème. »</i> Il lui avait demandé d'être <b>prête en coulisses</b> le soir de la première, « au cas où Isabelle aurait un malaise ».</p>` },
    alibi_hector: { type: 'temoignage', ico: '🗣️', titre: "Hector : sa soirée",
      txt: `<p><i>« Sorti à 22 h 18, avant l'accident. J'avais vu assez de Phèdre. »</i></p>` },
    temoin_hector: { type: 'temoignage', ico: '👁️', titre: "Hector : Delorme en bras de chemise", heure: '15:25', heureTxt: 'Delorme file vers les coulisses',
      txt: `<p>Hector, venu retirer ses places vers 15 h 25, a vu <b>Maurice Delorme traverser le foyer en bras de chemise, son smoking de velours sur le bras</b>, se hâter vers les coulisses. <i>« Il avait l'air pressé. Je n'y ai pas fait attention. »</i></p>` },
    temoin_odette: { type: 'temoignage', ico: '👁️', titre: 'Odette croise Delorme', heure: '15:48', heureTxt: 'Delorme descend des coulisses',
      txt: `<p>Vers 15 h 48, en allant chercher du fil, Odette a croisé Monsieur Delorme près de la porte des coulisses : <b>essoufflé, de la poussière sur son smoking de velours noir</b>. Il lui a dit : « Je cherchais Basile. »</p>` },
    secret_odette: { type: 'temoignage', ico: '🗣️', titre: "Odette : la vente annoncée",
      txt: `<p>Isabelle voulait vendre sa part. Elle l'a annoncé à Delorme <b>vendredi soir</b> : il est devenu <b>« blanc comme un linge »</b>. Elle disait : « Je ne veux pas mourir sous une charpente qui s'effondre. »</p>` },
    aveu_delorme: { type: 'temoignage', ico: '💥', titre: 'AVEUX de Maurice Delorme', stamp: 'AVEUX',
      txt: `<p><i>« Elle allait vendre. Le théâtre rasé pour un parking ! J'ai scié la corde à 15 h 30, décroché le câble… Je l'ai placée sous le lustre, j'ai écrit l'effet. Basile ne savait rien. Elle est morte en pleine lumière, comme elle l'aurait voulu. »</i></p>` }
  },

  suspects: [
    { id: 'delorme', nom: 'Maurice Delorme', age: 61, role: 'Directeur et metteur en scène', ini: 'MD', color: '#4a3a52', trust0: 1,
      look: { skin: '#dcb591', hair: '#9a9a9a', style: 'slick', beard: 'goatee', glasses: true, clothes: '#1b1b22', collar: 'suit', extra: 'bowtie', bg: '#4a3a52' },
      bio: "Fils du fondateur du théâtre, il le dirige depuis vingt ans avec Isabelle. Séducteur, éloquent, toujours en représentation.",
      perso: ['Charmeur', 'Théâtral', 'Cache sa peur'],
      intro: "Mon Dieu… Isabelle. Vingt ans de scène côte à côte. Le théâtre ne s'en remettra pas.",
      defaut: "Ce n'est pas un indice, inspecteur, c'est un accessoire. Un théâtre en est rempli.",
      refuse: { press: "Je ne répondrai pas à ces insinuations sans mon avocat.", trust: "Je ne vous connais pas assez pour en parler." },
      tone: { courtois: [1, 0], neutre: [0, 0], ferme: [-1, 1] },
      topics: [
        { id: 'ou', q: 'Où étiez-vous à 22 h 31 ?', a: "Dans ma loge d'honneur, la numéro un, avec M. Duval, du cabinet du ministre. Nous avons vu le lustre tomber sous nos yeux. Interrogez la salle entière !", gives: ['alibi_delorme'] },
        { id: 'apm', q: 'Et dans l\'après-midi, entre 15 h et 16 h ?', a: "À mon bureau, au téléphone avec le cabinet du ministre. Une longue conversation, il fallait obtenir sa venue ce soir.", gives: ['alibi_delorme_apm'] },
        { id: 'isabelle', q: 'Quelle était votre relation avec Isabelle ?', a: "Ma plus vieille amie. Associée, complice, sœur de théâtre. Je lui devais tout." },
        { id: 'cles', q: 'Qui possède une clé des cintres ?', a: "Basile, Hugo le machiniste, et moi. La mienne reste toujours dans le tiroir de mon bureau." },
        { id: 'effet', q: "Qui a imaginé l'effet de frisson du lustre ?", req: ['feuille_conduite'], a: "Moi, bien sûr, c'est ma mise en scène ! Un simple frisson de lumière pour la mort de Phèdre. Mais scier la corde ? Vous me prenez pour un monstre ?", facts: ['effet_delorme'] },
        { id: 'vente', q: 'Isabelle voulait-elle vendre sa part du théâtre ?', req: ['lettre_promoteur'], needPress: 2, a: "…C'est exact. Elle me l'a dit vendredi. Je ne l'ai pas cru. Je lui ai dit qu'elle plaisantait." },
        { id: 'avenir', q: 'Qui hérite du théâtre, maintenant ?', needTrust: 2, a: "Je ne veux pas y penser. Le notaire verra. Nous avions un pacte d'associés, bien sûr, une vieille précaution de mon père.", facts: ['pacte_mentionne'] }
      ],
      preuves: {
        lettre_promoteur: { req: ['topic:delorme:isabelle'], contradiction: true, press: 2, a: "Cette lettre ? Elle ne m'a jamais… Elle m'aurait trahi ! (il se reprend) Je ne savais pas qu'elle allait si loin." },
        fiche_standard: { req: ['topic:delorme:apm'], contradiction: true, press: 2, a: "Dix minutes… j'ai dû rappeler depuis le bureau d'à côté. Ou travailler seul. Je ne chronomètre pas mes après-midi, inspecteur !" },
        registre_cles: { req: ['tableau_cles'], press: 1, a: "Ma clé a dû être empruntée par quelqu'un. Ça arrive dans un théâtre." },
        temoin_odette: { req: ['topic:delorme:apm'], contradiction: true, press: 2, a: "Odette a la vue qui baisse… elle confond les jours, les heures." },
        temoin_hector: { req: ['topic:delorme:apm'], contradiction: true, press: 2, a: "Pinel ? Cet homme me hait depuis 1946. Il dirait n'importe quoi." },
        labo_velours: { req: ['topic:delorme:apm'], press: 1, a: "Du velours noir ? Tout le théâtre en est plein : les rideaux, les costumes, les tentures !" },
        feuille_conduite: { press: 1, a: "Oui, j'ai demandé cet effet. Je vous l'ai dit. Ce n'est pas un crime." },
        cahier_mise_en_scene: { req: ['topic:delorme:effet'], contradiction: true, press: 2, a: "C'est de la mise en scène ! Les actrices meurent où le metteur en scène le décide. C'est tout." },
        labo_encre: { req: ['topic:delorme:effet'], contradiction: true, press: 2, a: "Mon encre… Beaucoup de gens y ont accès. Mon bureau est un moulin !" },
        pacte_associes: { req: ['topic:delorme:avenir'], contradiction: true, press: 2, a: "Un pacte de famille, rien de plus ! Il date de mon père !" },
        labo_cutter: { press: 1, a: "Un outil de décor, c'est tout. Prêté, perdu, retrouvé. Je ne sais plus." },
        confidence_lola: { contradiction: true, press: 2, a: "Cette petite… ! Je lui ai promis des choses, comme à toutes. Et alors ?" }
      },
      secrets: [
        { id: 'aveu', crack: true, titre: 'Il craque !', press: 4, req: ['shown:delorme:fiche_standard', 'shown:delorme:pacte_associes'],
          a: "Assez ! … Elle allait vendre. Le théâtre rasé pour un parking ! J'ai scié la corde à 15 h 30, décroché le câble de sécurité. Je l'ai placée sous le lustre, j'ai écrit l'effet de ma main. Basile ne savait rien. Elle est morte en pleine lumière… comme elle l'aurait voulu.", gives: ['aveu_delorme'] }
      ] },

    { id: 'lola', nom: 'Lola Vasseur', age: 29, role: 'Comédienne, doublure', ini: 'LV', color: '#3a5a7a', trust0: 1,
      look: { skin: '#e8c3a4', hair: '#b3562a', style: 'long', clothes: '#3a5a7a', collar: 'dress', bg: '#3a4a60' },
      bio: "Jeune actrice dévorée d'ambition. Doublure d'Isabelle depuis deux saisons, elle attendait son heure.",
      perso: ['Ambitieuse', 'Rancunière', 'Fragile'],
      intro: "Vous voulez m'accabler, c'est ça ? Parce que je jouerai Phèdre demain ? Allez-y.",
      defaut: "Je ne vois pas le rapport avec moi.",
      refuse: { trust: "Je ne vous dirai rien. Vous me regardez comme une coupable.", press: "Non. Je n'ai rien à ajouter." },
      tone: { courtois: [1, 0], neutre: [0, 0], ferme: [-1, 1] },
      topics: [
        { id: 'ou', q: 'Où étiez-vous à 22 h 31 ?', a: "Dans ma loge, à relire mon texte. Seule, évidemment.", gives: ['alibi_lola'] },
        { id: 'role', q: 'Alliez-vous reprendre le rôle ?', a: "C'est la règle : la doublure joue. Mais je ne l'ai pas tuée pour ça !" },
        { id: 'isabelle', q: "Que pensiez-vous d'Isabelle ?", a: "Une tyran en robe de soie. Elle m'a humiliée devant toute la troupe. Mais de là à la tuer… Je l'admirais, aussi, malgré tout." },
        { id: 'apm', q: "Que faisiez-vous cet après-midi ?", a: "Essayage de la robe de Phèdre chez Odette, de 15 h à 16 h passées. Demandez-lui." },
        { id: 'delorme', q: 'Quels étaient vos rapports avec M. Delorme ?', needTrust: 3, a: "Professionnels, évidemment… " }
      ],
      preuves: {
        fiche_essayage: { trust: 1, a: "Voilà, vous voyez bien ! J'étais chez Odette tout l'après-midi, pas dans les cintres." },
        journal_regie: { req: ['topic:lola:ou'], contradiction: true, press: 2, a: "Ça… C'est vrai, j'étais en coulisses, en costume. Mais ce n'est pas ce que vous croyez !" },
        carte_bouquet: { a: "Les fleurs d'Hector. Il en envoie à toutes celles qu'il éreinte." }
      },
      secrets: [
        { id: 'confiance', titre: 'Une confidence', trust: 3, a: "Bon. Maurice et moi… depuis un an. Il m'a promis le rôle de Phèdre. Il y a deux semaines, il m'a dit : « Après la première, Isabelle ne sera plus un problème. » Je croyais qu'il parlait de lui faire une scène. Il m'avait demandé d'être prête en coulisses, ce soir, « au cas où Isabelle aurait un malaise ».", gives: ['confidence_lola'] },
        { id: 'pression', titre: 'Elle cède', press: 3, req: ['shown:lola:journal_regie'], a: "D'accord ! J'étais en coulisses parce que Maurice me l'avait demandé : « au cas où Isabelle aurait un malaise ». Il me promettait le rôle depuis un an. Il m'a dit : « Après la première, Isabelle ne sera plus un problème. »", gives: ['confidence_lola'] }
      ] },

    { id: 'basile', nom: 'Basile Perrin', age: 52, role: 'Régisseur général', ini: 'BP', color: '#2a3a4a', trust0: 2,
      look: { skin: '#d3a37d', hair: '#4a3a2a', style: 'short', beard: 'stache', clothes: '#2a3a4a', collar: 'knit', bg: '#34444e' },
      bio: "Ancien marin, vingt-cinq ans de métier à l'Éclat. Il connaît chaque corde du théâtre — et se croit responsable de tout.",
      perso: ['Loyal', 'Scrupuleux', 'Rongé par la culpabilité'],
      intro: "C'est moi. C'est moi qui l'ai tuée. J'ai lâché le frein… Arrêtez-moi, inspecteur.",
      apaise: "… Pardon. C'est le choc. Posez vos questions.",
      defaut: "Je ne sais pas ce que c'est. Je m'occupe de la scène, pas de ça.",
      refuse: { trust: "Je ne peux pas… Pas encore.", press: "Je vous ai tout dit. J'ai avoué, non ?" },
      tone: { courtois: [1, 0], neutre: [0, 0], ferme: [-1, 1] },
      topics: [
        { id: 'conf', q: 'Vous dites avoir tué Isabelle ?', a: "J'ai donné le top 88, j'ai lâché le frein comme sur la feuille, et le lustre est tombé. C'est moi, je vous dis !", gives: ['aveu_basile'] },
        { id: 'feuille', q: 'Qui vous a remis cette conduite avec l\'effet 88 ?', req: ['topic:basile:conf'], needTrust: 3, a: "Elle était sur mon pupitre à 17 h, corrigée à l'encre violette. Pas de signature. Le patron m'avait dit de suivre la conduite « à la lettre, sans poser de questions ».", gives: ['temoin_basile'] },
        { id: 'apm', q: 'Où étiez-vous entre 15 h et 16 h ?', a: "Au Café du Passage, avec Hugo, un calvados après le déjeuner. On était de retour à 16 h pile." },
        { id: 'cles', q: 'La clé des cintres : qui la possède ?', a: "La mienne ne quitte jamais ma ceinture. Hugo a la sienne. Celle de la direction est dans le tiroir du patron." },
        { id: 'corde', q: 'Aviez-vous contrôlé cette corde ?', a: "Hugo l'a vérifiée à midi, elle était saine. Je l'aurais vu sinon : je suis du métier." },
        { id: 'patron', q: 'Comment était le patron ces derniers jours ?', needTrust: 3, a: "Tendu. Il montait souvent seul aux cintres, il disait que c'est là-haut qu'on respire. Il n'a pas dormi depuis vendredi." }
      ],
      preuves: {
        feuille_conduite: { trust: 1, a: "C'est ma conduite ! Cette ligne 88, je l'ai suivie à la lettre…" },
        addition_bistrot: { trust: 1, a: "Voilà qui prouve que j'étais au café, pas dans les cintres. Mais ça ne change rien : c'est ma main qui a lâché le frein." },
        labo_corde: { trust: 1, a: "Sciée ? … Alors ce n'est pas le frein ? (son visage change) Quelqu'un a préparé ça bien avant moi…" },
        cahier_mise_en_scene: { trust: 1, a: "Ce cahier… Le dernier placement a été changé à 14 h, je m'en souviens. Je n'ai pas compris pourquoi." }
      },
      secrets: [
        { id: 'reprise', titre: 'Il se reprend', trust: 3, req: ['labo_corde'], a: "Attendez… Si la corde était sciée, alors le frein n'y est pour rien. Je n'ai pas tué Isabelle. Quelqu'un m'a utilisé ! Le patron m'a remis cette feuille en me regardant dans les yeux… « à la lettre, sans poser de questions ».", gives: ['temoin_basile'] }
      ] },

    { id: 'hector', nom: 'Hector Pinel', age: 57, role: 'Critique dramatique', ini: 'HP', color: '#4a3a28', trust0: 1,
      look: { skin: '#e0b896', hair: '#bdb6a8', style: 'gray', beard: 'stache', glasses: true, clothes: '#4a3a28', collar: 'suit', extra: 'scarf', hat: '#2a2a2a', bg: '#4a4034' },
      bio: "La plume la plus redoutée de Paris. Il a éreinté Isabelle pendant vingt ans, tout en ne ratant aucune de ses premières.",
      perso: ['Caustique', 'Vaniteux', 'Rancunier'],
      intro: "Je suis critique, inspecteur, pas assassin. Quoique certains soirs…",
      defaut: "Je trouve cela très pauvre comme argument.",
      refuse: { trust: "Je ne confie rien à la police. C'est une règle d'hygiène.", press: "Vous n'obtiendrez rien de plus." },
      tone: { courtois: [1, 0], neutre: [0, 0], ferme: [-1, 1] },
      topics: [
        { id: 'ou', q: 'Où étiez-vous à 22 h 31 ?', a: "Sorti à 22 h 18, avant l'accident. J'avais vu assez de Phèdre pour la soirée. Mon vestiaire doit avoir la souche.", gives: ['alibi_hector'] },
        { id: 'critique', q: "Qu'écriviez-vous sur Isabelle ?", a: "Que son temps était passé. Rien de plus que la vérité." },
        { id: 'brouillon', q: 'Vous écrivez « il faudrait que le lustre lui tombe dessus »…', req: ['critique_brouillon'], needPress: 1, a: "Une métaphore ! Une figure de style ! Faut-il être policier pour ne pas savoir ce qu'est une hyperbole ?" },
        { id: 'salle', q: 'Qui avez-vous vu dans la salle ?', a: "M. Delorme dans sa loge avec un monsieur du ministère, à l'entracte. Il avait l'air… ravi. Ce qui n'est pas son habitude un soir de première." },
        { id: 'passe', q: 'Aviez-vous des rapports personnels avec Isabelle ?', needTrust: 2, a: "Elle m'a éconduit il y a vingt ans. Je ne lui en ai jamais vraiment voulu. Enfin, presque." },
        { id: 'vu', q: "Avez-vous remarqué quelque chose d'inhabituel cet après-midi ?", needTrust: 3, a: "Vers 15 h 25, en retirant mes invitations, j'ai vu Maurice Delorme traverser le foyer en bras de chemise, son smoking de velours sur le bras, et filer vers les coulisses. Pressé. Je n'y ai pas pensé.", gives: ['temoin_hector'] }
      ],
      preuves: {
        vestiaire: { trust: 1, a: "Vous voyez : 22 h 18. J'étais déjà dehors." },
        photo_parvis: { trust: 1, a: "Ah, ce photographe ! Pour une fois, il sert à quelque chose." },
        carte_bouquet: { a: "Mes roses ! La plus grande, vraiment. Je ne mens pas toujours." },
        critique_brouillon: { req: ['topic:hector:critique'], press: 1, a: "Un brouillon froissé ! On a le droit d'être cruel dans un brouillon." }
      },
      secrets: [] },

    { id: 'odette', nom: 'Odette Garnier', age: 63, role: 'Habilleuse', ini: 'OG', color: '#5a4a3a', trust0: 2,
      look: { skin: '#e4c3a5', hair: '#d8d4cc', style: 'bun', clothes: '#5a4a3a', collar: 'apron', bg: '#4a3e34' },
      bio: "Elle habille Isabelle depuis trente ans. Elle voit tout, entend tout, et ne dit presque rien.",
      perso: ['Discrète', 'Fidèle', 'Voit tout'],
      intro: "Pauvre Madame… Trente ans que je l'habille. Jamais elle n'aurait mérité ça.",
      defaut: "Je… je ne sais pas ce que c'est, monsieur l'inspecteur.",
      refuse: { trust: "Je ne voudrais pas faire du tort à quelqu'un. Pas encore.", press: "Je n'ai plus rien à dire." },
      tone: { courtois: [1, 0], neutre: [0, 0], ferme: [-2, 1] },
      topics: [
        { id: 'ou', q: 'Où étiez-vous à 22 h 31 ?', a: "Dans la loge de Madame, à repasser son peignoir pour la sortie. J'ai entendu un fracas, un cri… j'ai couru." },
        { id: 'apm', q: "Et dans l'après-midi ?", a: "Essayage de Mlle Vasseur, de 15 h 10 à 16 h 15, dans la loge 4. Je ne l'ai quasiment pas quittée." },
        { id: 'isabelle', q: "Isabelle avait-elle des ennemis ?", a: "Mlle Vasseur la jalousait. M. Pinel la haïssait. Et Monsieur Delorme… il l'aimait trop pour la perdre, je crois." },
        { id: 'vente', q: "Isabelle vous avait-elle confié ses projets ?", needTrust: 2, a: "Elle voulait vendre sa part, lundi. « Je ne veux pas mourir sous une charpente qui s'effondre », disait-elle. Elle l'a annoncé à Monsieur Delorme vendredi soir. Il est devenu blanc comme un linge.", gives: ['secret_odette'] },
        { id: 'vu', q: "Avez-vous croisé M. Delorme dans l'après-midi ?", needTrust: 3, a: "Vers 15 h 48, en allant chercher du fil, je l'ai croisé près de la porte des coulisses. Essoufflé, de la poussière sur son smoking de velours noir. Il m'a dit : « Je cherchais Basile. »", gives: ['temoin_odette'] },
        { id: 'liaison', q: 'Savez-vous quelque chose sur Lola et Delorme ?', needTrust: 3, a: "Ils se voient en cachette depuis un an. Tout le théâtre feint de ne pas le savoir.", facts: ['liaison'] }
      ],
      preuves: {
        fiche_essayage: { trust: 1, a: "C'est ma fiche. Mlle Vasseur n'a pas bougé de ma loge." },
        ciseaux: { trust: 1, a: "Mes ciseaux de trente ans ! Ils mâchent plus qu'ils ne coupent. Vous croyez que… non !" },
        registre_cles: { a: "Je n'y touche jamais, aux clés. Ce n'est pas mon rayon." }
      },
      secrets: [] }
  ],

  deductions: [
    { id: 'd_sabotage', a: 'labo_corde', b: 'cable_secu', titre: 'Ce n\'est pas un accident', facts: ['sabotage'],
      txt: "La corde a été <b>sciée</b> au cutter, et le câble de sécurité a été <b>décroché à la main</b>. Deux défaillances volontaires : <b>ce n'est pas un accident, c'est un sabotage</b>.", hint: "La corde et le câble de sécurité racontent-ils la même histoire ?" },
    { id: 'd_cle_direction', a: 'registre_cles', b: 'tableau_cles', titre: 'La clé de la direction',
      txt: "La clé n° 3 est celle de la <b>direction</b>. Elle a été sortie de <b>15 h 20 à 15 h 50</b>, sans nom. Seules trois clés ouvrent les cintres : régisseur, machiniste, direction.", hint: "Qui possède la clé n° 3 ?" },
    { id: 'd_creneau', a: 'labo_corde', b: 'd_cle_direction', titre: 'Le créneau du sabotage', facts: ['creneau'],
      txt: "La corde a été sciée plusieurs heures avant le spectacle : <b>dans l'après-midi, pendant que la clé de la direction était sortie</b> (15 h 20 – 15 h 50).", hint: "Quand la corde a-t-elle été coupée ? Quelle clé était dehors à ce moment-là ?" },
    { id: 'd_appel', a: 'fiche_standard', b: 'alibi_delorme_apm', titre: 'Delorme a menti sur son après-midi',
      txt: "Delorme affirme avoir passé l'après-midi au téléphone avec le ministère. Le standard prouve que <b>l'appel n'a duré que 10 minutes (14 h 50 – 15 h 00)</b>. Entre 15 h 00 et 16 h 00, <b>personne ne l'a vu</b>.", hint: "Son alibi de l'après-midi tient-il face au standard téléphonique ?" },
    { id: 'd_vu', a: 'temoin_hector', b: 'temoin_odette', titre: 'Deux témoins, un aller-retour', facts: ['vu_cintres'],
      txt: "À <b>15 h 25</b>, Hector voit Delorme filer vers les coulisses, veste sur le bras. À <b>15 h 48</b>, Odette le croise en sortant, essoufflé et poussiéreux. <b>Il a passé 23 minutes dans les coulisses</b> — pile dans le créneau où sa clé était sortie.", hint: "Deux témoignages à 20 minutes d'intervalle pourraient se compléter." },
    { id: 'd_presence', a: 'd_vu', b: 'd_appel', titre: 'Delorme était aux cintres', facts: ['delorme_cintres'],
      txt: "Menteur sur son emploi du temps, vu entrant et sortant des coulisses, sa clé empruntée : <b>Maurice Delorme est monté aux cintres pendant le créneau du sabotage</b>.", hint: "Reliez la déduction des témoins et celle de l'appel." },
    { id: 'd_velours', a: 'labo_velours', b: 'delorme', req: ['temoin_odette'], titre: 'Le fil de velours',
      txt: "Le fil trouvé sur l'échelle est du <b>velours de soie noir de smoking</b> : exactement la veste que portait Delorme, de l'aveu d'Odette et d'Hector. Il a posé le pied sur cette échelle.", hint: "À qui appartient ce velours de soie noir ?" },
    { id: 'd_conduite', a: 'feuille_conduite', b: 'cahier_mise_en_scene', titre: 'Un piège mis en scène', facts: ['mise_en_scene'],
      txt: "Le même jour, à la même encre violette : <b>(1)</b> la mort d'Isabelle a été déplacée pile sous le lustre, <b>(2)</b> un effet « lâcher le frein » a été ajouté sur sa dernière réplique. La victime a été placée <b>sous le lustre, au moment où le frein serait relâché</b>.", hint: "La conduite et le cahier de mise en scène : que changent-ils ensemble ?" },
    { id: 'd_premeditation', a: 'd_conduite', b: 'd_sabotage', titre: 'Un meurtre prémédité', facts: ['premeditation'],
      txt: "Corde sciée, câble décroché, victime déplacée sous le lustre, frein relâché sur commande : <b>un piège minutieux, préparé l'après-midi par quelqu'un qui connaît parfaitement la machinerie… et la mise en scène</b>.", hint: "Sabotage et mise en scène forment-ils un seul plan ?" },
    { id: 'd_encre', a: 'labo_encre', b: 'feuille_conduite', titre: "L'encre violette",
      txt: "L'encre « Pourpre de Lenoir » est celle de l'encrier de <b>Delorme</b>, qui en commande une bouteille par mois. Les ajouts de la conduite et du cahier sont de <b>sa main</b>.", hint: "L'encre violette de la conduite a-t-elle un propriétaire ?" },
    { id: 'd_cutter', a: 'labo_cutter', b: 'labo_corde', titre: "L'outil du sabotage",
      txt: "Le cutter trouvé dans le tiroir de Delorme porte des fibres de <b>chanvre</b>, de même nature que la corde sciée. <b>C'est l'outil du crime</b> (la lame a été changée pour effacer les traces).", hint: "Le cutter du directeur et la corde sciée : quel rapport ?" },
    { id: 'd_cutter_d', a: 'd_cutter', b: 'delorme', titre: 'Le cutter de Delorme',
      txt: "Le cutter vient du tiroir de son bureau, le même où il garde la clé n° 3. Ce sont <b>ses affaires, son tiroir, sa lame</b>.", hint: "À qui appartiennent le cutter et le tiroir ?" },
    { id: 'd_mobile', a: 'pacte_associes', b: 'lettre_promoteur', titre: 'Le mobile : le pacte', facts: ['mobile_pacte'],
      txt: "Isabelle vendait sa part à un promoteur lundi, le théâtre serait <b>rasé pour un parking</b>. Mais si elle mourait avant, <b>le pacte d'associés donnait ses parts à Delorme pour 1 000 francs</b>. Il fallait donc qu'elle meure avant lundi.", hint: "Le pacte et la lettre du promoteur ont des dates à comparer." },
    { id: 'd_mobile_d', a: 'd_mobile', b: 'delorme', titre: 'Delorme avait tout à gagner', facts: ['mobile_ok'],
      txt: "Seul <b>Maurice Delorme</b> bénéficiait du pacte. Sa mort le sauvait ; sa vente le ruinait. Odette confirme : <i>« blanc comme un linge »</i> à l'annonce de la vente.", hint: "Qui profitait du pacte ?" },
    { id: 'd_basile', a: 'temoin_basile', b: 'basile', refute: true, titre: 'Basile : un instrument',
      txt: "Basile a suivi une conduite <b>trafiquée par un autre</b> : il a lâché le frein sans savoir que la corde était sciée et la victime déplacée. <b>Il a servi d'instrument, pas de meurtrier.</b>", hint: "Basile savait-il ce qu'il faisait en lâchant le frein ?" },
    { id: 'd_basile_alibi', a: 'addition_bistrot', b: 'basile', refute: true, titre: 'Basile au café',
      txt: "À 15 h 25, Basile et Hugo étaient au Café du Passage : l'addition est datée et paraphée. <b>Basile n'a pas pu scier la corde à 15 h 30.</b>", hint: "Où était Basile pendant le créneau du sabotage ?" },
    { id: 'd_lola', a: 'fiche_essayage', b: 'lola', refute: true, titre: "Lola chez l'habilleuse",
      txt: "Lola était en essayage chez Odette de <b>15 h 10 à 16 h 15</b>. Elle a menti sur sa soirée, mais n'a pas pu scier la corde.", hint: "L'après-midi de Lola est-il vérifiable ?" },
    { id: 'd_lola_conf', a: 'confidence_lola', b: 'delorme', titre: 'La promesse de Maurice', facts: ['promesse_role'],
      txt: "Delorme avait promis le rôle à Lola et lui a demandé d'être <b>prête en coulisses</b> le soir de la première, « au cas où Isabelle aurait un malaise ». Il savait qu'Isabelle ne jouerait pas la fin.", hint: "La confidence de Lola parle d'un homme précis." },
    { id: 'd_hector', a: 'photo_parvis', b: 'vestiaire', refute: true, titre: 'Hector hors de portée',
      txt: "Le vestiaire (22 h 18) et la photographie du parvis (22 h 25) le montrent <b>dehors</b>. Et il ne possédait pas de clé des cintres : <b>Hector est écarté</b>.", hint: "Le critique pouvait-il être dans le théâtre à 22 h 31 ?" },
    { id: 'd_odette', a: 'labo_ciseaux', b: 'labo_corde', refute: true, titre: "Les ciseaux d'Odette",
      txt: "Les ciseaux d'Odette écrasent les fibres ; la corde a été tranchée net par une <b>lame de rasoir</b>. <b>Odette est hors de cause</b>, et son témoignage n'en a que plus de poids.", hint: "Les ciseaux d'Odette pouvaient-ils scier cette corde ?" }
  ],

  events: [
    { id: 'faux_aveu', req: ['aveu_basile'], twist: { ico: '🎭', titre: 'Un aveu bien commode',
      txt: "Le régisseur s'accuse. Tout le monde respire : l'affaire est close ? <b>Pas si vite.</b> Un homme qui s'accuse si vite protège souvent quelqu'un, ou croit simplement être coupable. Une confession n'est pas une preuve : <b>cherchez comment le lustre a été truqué</b>." } },
    { id: 'perquisition', req: ['d_sabotage', 'd_conduite'], twist: { ico: '⚖️', titre: 'Commission rogatoire',
      txt: "Corde sciée, câble décroché, conduite truquée : ce ne peut être qu'un homme qui a la main sur la scène, la régie et la machinerie. Le juge signe une <b>commission rogatoire</b> : vous pouvez désormais <b>fouiller le bureau du directeur</b>." } },
    { id: 'basculement', req: ['d_presence'], twist: { ico: '🕯️', titre: "L'homme qui montait aux cintres",
      txt: "Menteur sur son après-midi, vu aux abords des cintres, sa clé sortie… <b>Maurice Delorme a monté l'escalier de la mort d'Isabelle.</b> Il reste à l'ébranler : confrontez-le à ses mensonges, pièce après pièce." } }
  ],

  accusation: {
    questions: [
      { id: 'coupable', label: "Qui est responsable de la mort d'Isabelle Montclair ?", type: 'suspect', right: 'delorme' },
      { id: 'moyen', label: 'Comment le lustre est-il tombé ?', right: 'sabotage', opts: [
        { id: 'accident', txt: "Un accident : usure d'un câble mal entretenu" },
        { id: 'sabotage', txt: 'Une corde sciée à l\'avance, puis le frein relâché au bon moment par une conduite truquée' },
        { id: 'poison', txt: "Un malaise provoqué par un poison dans la loge d'Isabelle" },
        { id: 'pousse', txt: 'Isabelle a été poussée sous le lustre par un comédien' }] },
      { id: 'mobile', label: 'Quel est le mobile ?', right: 'pacte', opts: [
        { id: 'pacte', txt: "Empêcher la vente du théâtre à un promoteur et récupérer ses parts par le pacte d'associés" },
        { id: 'role', txt: "La jalousie d'une doublure qui voulait le rôle" },
        { id: 'critique', txt: "Une vengeance de critique éconduit" },
        { id: 'amour', txt: 'Un crime passionnel' }] },
      { id: 'top', label: 'Qui a donné le « top » fatal, et en connaissance de cause ?', right: 'basile_ignore', opts: [
        { id: 'basile_ignore', txt: 'Basile Perrin, qui suivait une conduite truquée sans rien savoir' },
        { id: 'basile_complice', txt: "Basile Perrin, complice du directeur" },
        { id: 'lola', txt: 'Lola Vasseur depuis les coulisses' },
        { id: 'hugo', txt: 'Hugo, le machiniste, qui a lâché le frein de son plein gré' }] }
    ],
    preuves: { need: 3, max: 4, good: ['d_presence', 'd_premeditation', 'd_encre', 'd_cutter', 'd_cutter_d', 'd_mobile_d', 'd_creneau', 'd_appel', 'd_vu', 'temoin_hector', 'temoin_odette', 'fiche_standard', 'registre_cles', 'feuille_conduite', 'labo_corde', 'pacte_associes', 'labo_encre', 'labo_cutter', 'aveu_delorme', 'd_conduite'] },
    endings: [
      { id: 'parfait', ton: 'win', base: 70, titre: 'Rideau !', when: c => c.allRight && c.good >= c.need,
        txt: `<p>Quand vous exposez la chaîne complète — l'encre violette, le créneau de 15 h 20, le standard, le pacte — Maurice Delorme tente un dernier effet de manche, puis <b>s'effondre sur le plateau, devant la troupe</b>.</p><p>Basile Perrin est blanchi : il pleure comme un enfant. Lola ne montera jamais sur scène à l'Éclat. Le théâtre est vendu à la ville, qui le classe monument historique. Une plaque neuve est posée : <i>« À Isabelle Montclair, morte en pleine lumière. »</i></p>` },
      { id: 'bien', ton: 'win', base: 58, titre: 'Le coupable sous les projecteurs', when: c => c.culprit && c.good >= c.need,
        txt: `<p>Delorme est arrêté, mais certaines de vos conclusions étaient floues (méthode, mobile, ou rôle de Basile). La défense plaide l'accident, puis la manipulation d'un régisseur dépressif. <b>Il sera condamné, mais après un procès éprouvant.</b></p>` },
      { id: 'non_lieu', ton: 'partial', base: 35, titre: 'Non-lieu', when: c => c.culprit,
        txt: `<p>Vous aviez raison sur le coupable, mais vos preuves tiennent à un fil. L'avocat de Delorme plaide : <i>« Un fil de velours ? Du velours, il y en a partout au théâtre ! »</i> Le juge prononce un <b>non-lieu</b>. Delorme rachète les parts d'Isabelle pour 1 000 francs et rouvre la saison.</p>` },
      { id: 'faux_basile', ton: 'lose', base: 8, titre: 'Le régisseur sacrifié', when: c => c.ans.coupable === 'basile',
        txt: `<p>Basile Perrin avait avoué : le tribunal vous suit sans broncher. Il est condamné à dix ans pour homicide. <b>Il n'a fait que suivre une feuille.</b></p><p>Maurice Delorme, libre, rachète les parts d'Isabelle pour un franc symbolique. Il fait poser une plaque à sa mémoire. Il la caresse parfois, en souriant.</p>` },
      { id: 'faux_lola', ton: 'lose', base: 8, titre: 'La doublure', when: c => c.ans.coupable === 'lola',
        txt: `<p>La belle ambitieuse, la rivale, le rôle de Phèdre à prendre… <b>Lola Vasseur est arrêtée</b>. Au procès, son alibi de l'après-midi fait s'effondrer l'accusation. Acquittée, ruinée, elle ne remontera jamais sur scène.</p><p>Delorme, lui, l'embrasse en public « pour lui exprimer son soutien ».</p>` },
      { id: 'faux_hector', ton: 'lose', base: 8, titre: 'La plume assassine', when: c => c.ans.coupable === 'hector',
        txt: `<p>Hector Pinel, le critique, a écrit « il faudrait que le lustre lui tombe dessus ». Mais le vestiaire et la photographie du parvis l'innocentent. <b>Vous avez accusé un homme qui n'était même plus dans le théâtre.</b></p><p>Le tribunal vous reproche un acharnement ridicule. Le vrai coupable applaudit depuis sa loge.</p>` },
      { id: 'faux_odette', ton: 'lose', base: 8, titre: 'La plus fidèle', when: c => c.ans.coupable === 'odette',
        txt: `<p>Accuser Odette Garnier, trente ans de service ? Le laboratoire l'a innocentée depuis longtemps. Vous brisez une vieille dame et <b>le seul témoin capable de confondre le vrai coupable</b>.</p>` },
      { id: 'faux', ton: 'lose', base: 8, titre: 'Fausse piste', when: () => true,
        txt: `<p>Votre accusation ne tient pas. Le juge la rejette, et le véritable saboteur reste libre.</p>` }
    ]
  },

  verite: `<p><b>Ce qui s'est vraiment passé.</b> Vendredi, Isabelle Montclair annonce à Maurice Delorme qu'elle vend sa part du théâtre à un promoteur, lundi : démolition, parking. Mais le <b>pacte d'associés</b> prévoit que si l'un des deux meurt, l'autre récupère ses parts pour <b>1 000 francs</b>. Il fallait qu'Isabelle disparaisse avant lundi.</p>
  <p>Samedi à 14 h, il modifie la mise en scène : la mort de Phèdre est déplacée <b>sous le lustre</b> (encre violette, la sienne). À <b>15 h 20</b>, il prend la clé n° 3, monte aux cintres, <b>scie la corde</b> au cutter aux quatre cinquièmes et <b>décroche le câble de sécurité</b>. Il redescend à 15 h 50 (Hector l'a vu monter à 15 h 25, Odette le croise à 15 h 48, un fil de son smoking reste sur l'échelle). Son alibi du téléphone ne couvre que 10 minutes.</p>
  <p>À 17 h il glisse sur le pupitre de Basile une conduite corrigée avec <b>un faux « effet de frisson » : lâcher le frein une seconde sur « Je meurs »</b>. À 22 h 31, Basile, fidèle, appelle le top 88. La corde cède. Delorme, dans sa loge avec un invité du ministère, a l'alibi parfait.</p>
  <p><b>Les fausses pistes :</b> Basile s'accuse à tort ; Lola (amante de Delorme, tenue prête en coulisses) était chez Odette tout l'après-midi ; Hector, odieux mais déjà dans un taxi ; Odette, dont les ciseaux ne peuvent pas avoir sectionné la corde.</p>`
});

/* Métadonnées pour le panneau d'hypothèses */
(function (c) {
  const pour = { delorme: ['registre_cles', 'fiche_standard', 'temoin_hector', 'temoin_odette', 'labo_velours', 'feuille_conduite', 'cahier_mise_en_scene', 'labo_encre', 'pacte_associes', 'cutter', 'labo_cutter', 'confidence_lola', 'secret_odette', 'aveu_delorme'] };
  const disc = { basile: ['addition_bistrot', 'temoin_basile'], lola: ['fiche_essayage'], hector: ['vestiaire', 'photo_parvis'], odette: ['labo_ciseaux'] };
  Object.entries(pour).forEach(([s, ids]) => ids.forEach(i => { const k = c.indices[i]; k.pour = (k.pour || []).filter(x => x !== s).concat(s); }));
  Object.entries(disc).forEach(([s, ids]) => ids.forEach(i => { const k = c.indices[i]; k.disculpe = (k.disculpe || []).concat(s); }));
})(CASES[CASES.length - 1]);
